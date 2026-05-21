import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { quizService } from "../../services/quizService.js";
import { patchModuleProgress } from "./moduleSlice.js";

// ─────────────────────────────────────────────────────────────────────────────
// CONFIG
// One attempt per module right now.
// To allow retries in future: change MAX_ATTEMPTS to a higher number.
// ─────────────────────────────────────────────────────────────────────────────
export const MAX_ATTEMPTS = 1;

// ─────────────────────────────────────────────────────────────────────────────
// ASYNC THUNKS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Start a new quiz attempt.
 * Called when user clicks "Start Quiz" on a module.
 */
export const startQuiz = createAsyncThunk(
  "quiz/start",
  async (moduleId, { rejectWithValue }) => {
    try {
      const res = await quizService.start(moduleId);
      return res.data; // { attemptId, questions, passingScore, ... }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to start quiz.",
      );
    }
  },
);

/**
 * Submit all locked answers to the backend for server-side grading.
 * Called automatically after the last question is answered.
 * Takes everything it needs from Redux state via getState().
 */
export const submitQuiz = createAsyncThunk(
  "quiz/submit",
  async (_, { getState, dispatch, rejectWithValue }) => {
    try {
      const { quiz } = getState();
      const { attemptId, moduleId, lockedAnswers } = quiz;

      // Shape answers into the format the backend expects
      const answers = Object.entries(lockedAnswers).map(
        ([questionId, selectedOption]) => ({
          questionId: Number(questionId),
          selectedOption,
        }),
      );

      const res = await quizService.submit(moduleId, { attemptId, answers });
      const payload = res.data;
      // { scorePercent, correctCount, totalQuestions, passed, results, courseProgress }

      // Optimistically patch module progress in the module slice
      dispatch(
        patchModuleProgress({
          moduleId,
          scorePercent: payload.scorePercent,
          passed: payload.passed,
          totalAttempts: 1,
        }),
      );

      return payload;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to submit quiz.",
      );
    }
  },
);

// ─────────────────────────────────────────────────────────────────────────────
// INITIAL STATE
// ─────────────────────────────────────────────────────────────────────────────

const initialState = {
  // ── Attempt metadata ──────────────────────────────────────────────────
  attemptId: null,
  moduleId: null,
  passingScore: 70,

  // ── Questions from API (no correct_option — server only) ─────────────
  // Each question: { id, question_text, option_a, option_b, option_c, option_d }
  questions: [],

  // ── Answer tracking ───────────────────────────────────────────────────
  // { [questionId]: 'A' | 'B' | 'C' | 'D' }
  // Once an answer is here it is LOCKED — cannot be changed.
  lockedAnswers: {},

  currentIndex: 0,

  // ── Result (from backend after submit) ───────────────────────────────
  // Array of { questionId, questionText, options, selectedOption,
  //            correctOption, isCorrect, explanation }
  results: null,
  scorePercent: null,
  correctCount: null,
  totalQuestions: null,
  passed: false,

  // ── Status machine ────────────────────────────────────────────────────
  // idle → loading → active → submitting → done
  //                              ↓ error on any step
  status: "idle", // 'idle' | 'loading' | 'active' | 'submitting' | 'done' | 'error'
  error: null,
};

// ─────────────────────────────────────────────────────────────────────────────
// SLICE
// ─────────────────────────────────────────────────────────────────────────────

const quizSlice = createSlice({
  name: "quiz",
  initialState,

  reducers: {
    /**
     * Lock an answer for the current question.
     * Once locked it cannot be changed (enforces one-answer-per-question rule).
     * If it's the last question the submit thunk is dispatched by the component.
     *
     * payload: { questionId: number, selectedOption: 'A'|'B'|'C'|'D' }
     */
    lockAnswer: (state, { payload }) => {
      const { questionId, selectedOption } = payload;
      // Guard: don't overwrite an already-locked answer
      if (state.lockedAnswers[questionId] !== undefined) return;
      state.lockedAnswers[questionId] = selectedOption;
    },

    /** Advance to the next question */
    nextQuestion: (state) => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
      }
    },

    /**
     * Reset quiz state when user navigates to a different module.
     * Does NOT reset if the module has `status === 'done'` — we keep
     * results visible until they explicitly leave.
     */
    resetQuiz: () => initialState,

    clearQuizError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // ── startQuiz ─────────────────────────────────────────────────────
    builder
      .addCase(startQuiz.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(startQuiz.fulfilled, (state, { payload }) => {
        state.status = "active";
        state.attemptId = payload.attemptId;
        state.moduleId = payload.moduleId;
        state.passingScore = payload.passingScore ?? 70;
        state.questions = payload.questions;
        state.currentIndex = 0;
        state.lockedAnswers = {};
        state.results = null;
        state.scorePercent = null;
        state.correctCount = null;
        state.passed = false;
      })
      .addCase(startQuiz.rejected, (state, { payload }) => {
        state.status = "error";
        state.error = payload || "Failed to start quiz.";
      });

    // ── submitQuiz ────────────────────────────────────────────────────
    builder
      .addCase(submitQuiz.pending, (state) => {
        state.status = "submitting";
        state.error = null;
      })
      .addCase(submitQuiz.fulfilled, (state, { payload }) => {
        state.status = "done";
        state.results = payload.results;
        state.scorePercent = payload.scorePercent;
        state.correctCount = payload.correctCount;
        state.totalQuestions = payload.totalQuestions;
        state.passed = payload.passed;
      })
      .addCase(submitQuiz.rejected, (state, { payload }) => {
        state.status = "error";
        state.error = payload || "Failed to submit quiz.";
      });
  },
});

export const { lockAnswer, nextQuestion, resetQuiz, clearQuizError } =
  quizSlice.actions;

// ─────────────────────────────────────────────────────────────────────────────
// SELECTORS
// ─────────────────────────────────────────────────────────────────────────────

export const selectQuizStatus = (state) => state.quiz.status;
export const selectQuizError = (state) => state.quiz.error;
export const selectQuizQuestions = (state) => state.quiz.questions;
export const selectQuizCurrentIndex = (state) => state.quiz.currentIndex;
export const selectQuizLockedAnswers = (state) => state.quiz.lockedAnswers;
export const selectQuizResults = (state) => state.quiz.results;
export const selectQuizScore = (state) => state.quiz.scorePercent;
export const selectQuizPassed = (state) => state.quiz.passed;
export const selectQuizCorrectCount = (state) => state.quiz.correctCount;
export const selectQuizTotalQ = (state) => state.quiz.questions.length;
export const selectPassingScore = (state) => state.quiz.passingScore;

/** The question currently on screen */
export const selectCurrentQuestion = (state) =>
  state.quiz.questions[state.quiz.currentIndex] ?? null;

/** Is the current question's answer already locked? */
export const selectIsCurrentLocked = (state) => {
  const q = state.quiz.questions[state.quiz.currentIndex];
  return q ? state.quiz.lockedAnswers[q.id] !== undefined : false;
};

/** The locked option for the current question (or null) */
export const selectCurrentLockedOption = (state) => {
  const q = state.quiz.questions[state.quiz.currentIndex];
  return q ? (state.quiz.lockedAnswers[q.id] ?? null) : null;
};

/** Is every question answered? (used to know when to auto-submit) */
export const selectAllAnswered = (state) => {
  const { questions, lockedAnswers } = state.quiz;
  return (
    questions.length > 0 &&
    questions.every((q) => lockedAnswers[q.id] !== undefined)
  );
};

/** Result entry for a specific questionId (post-submission) */
export const selectResultForQuestion = (questionId) => (state) =>
  state.quiz.results?.find((r) => r.questionId === questionId) ?? null;

export default quizSlice.reducer;

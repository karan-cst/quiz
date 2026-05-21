import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { moduleService } from "../../services/moduleService.js";

// ─────────────────────────────────────────────────────────────────────────────
// ASYNC THUNKS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Fetch all published modules with the user's progress overlaid.
 * Called once when QuizPage mounts.
 */
export const fetchModules = createAsyncThunk(
  "modules/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await moduleService.getAll();
      return res.data; // { modules, courseProgress }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to load modules.",
      );
    }
  },
);

/**
 * Sync video watch position to the backend.
 * Fires on every meaningful tick + on video end.
 */
export const syncVideoProgress = createAsyncThunk(
  "modules/syncVideoProgress",
  async ({ moduleId, watchedSeconds, isComplete }, { rejectWithValue }) => {
    try {
      await moduleService.updateVideoProgress(moduleId, {
        watchedSeconds,
        isComplete,
      });
      return { moduleId, watchedSeconds, isComplete };
    } catch (err) {
      // Non-critical — don't surface this error to the user
      return rejectWithValue(null);
    }
  },
);

// ─────────────────────────────────────────────────────────────────────────────
// INITIAL STATE
// ─────────────────────────────────────────────────────────────────────────────

const initialState = {
  // ── Data ──────────────────────────────────────────────────────────────
  modules: [], // full list from API, each item has a `.progress` key

  courseProgress: {
    completedModules: 0,
    totalModules: 0,
    courseProgressPercent: 0,
    isCourseComplete: false,
  },

  // ── UI state ──────────────────────────────────────────────────────────
  activeModuleId: null, // currently selected module id

  // ── Loading / error ───────────────────────────────────────────────────
  loading: false,
  error: null,
};

// ─────────────────────────────────────────────────────────────────────────────
// SLICE
// ─────────────────────────────────────────────────────────────────────────────

const moduleSlice = createSlice({
  name: "modules",
  initialState,

  reducers: {
    // ── Set active module ────────────────────────────────────────────────
    setActiveModule: (state, { payload: moduleId }) => {
      state.activeModuleId = moduleId;
    },

    /**
     * Optimistically mark a module as complete in the store
     * right after a passing quiz submission — no re-fetch needed.
     */
    markModuleComplete: (state, { payload: moduleId }) => {
      const mod = state.modules.find((m) => m.id === moduleId);
      if (mod) {
        mod.progress = {
          ...mod.progress,
          is_complete: true,
          quiz_status: "passed",
        };

        // Recalculate course progress
        const completed = state.modules.filter(
          (m) => m.progress?.is_complete,
        ).length;
        state.courseProgress.completedModules = completed;
        state.courseProgress.courseProgressPercent = Math.round(
          (completed / state.modules.length) * 100,
        );
        state.courseProgress.isCourseComplete =
          completed === state.modules.length;
      }
    },

    /**
     * Patch a module's progress after quiz submission.
     * payload: { moduleId, scorePercent, passed, totalAttempts }
     */
    patchModuleProgress: (state, { payload }) => {
      const mod = state.modules.find((m) => m.id === payload.moduleId);
      if (!mod) return;

      const prev = mod.progress ?? {};
      mod.progress = {
        ...prev,
        quiz_status: payload.passed ? "passed" : "failed",
        best_score_percent: Math.max(
          prev.best_score_percent ?? 0,
          payload.scorePercent,
        ),
        total_attempts: (prev.total_attempts ?? 0) + 1,
        is_complete: payload.passed ? true : prev.is_complete,
      };

      if (payload.passed) {
        const completed = state.modules.filter(
          (m) => m.progress?.is_complete,
        ).length;
        state.courseProgress.completedModules = completed;
        state.courseProgress.courseProgressPercent = Math.round(
          (completed / state.modules.length) * 100,
        );
        state.courseProgress.isCourseComplete =
          completed === state.modules.length;
      }
    },

    /** Patch video_watched flag locally after video finishes */
    markVideoWatched: (state, { payload: moduleId }) => {
      const mod = state.modules.find((m) => m.id === moduleId);
      if (mod?.progress) {
        mod.progress.video_watched = true;
      }
    },

    clearModules: () => initialState,
  },

  extraReducers: (builder) => {
    // ── fetchModules ─────────────────────────────────────────────────────
    builder
      .addCase(fetchModules.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchModules.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.modules = payload.modules;
        state.courseProgress = payload.courseProgress ?? state.courseProgress;

        // Auto-select the first incomplete module, or module 1 on first load
        if (!state.activeModuleId && payload.modules.length > 0) {
          const firstIncomplete = payload.modules.find(
            (m) => !m.progress?.is_complete,
          );
          state.activeModuleId = (firstIncomplete ?? payload.modules[0]).id;
        }
      })
      .addCase(fetchModules.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Failed to load modules.";
      });

    // ── syncVideoProgress ─────────────────────────────────────────────────
    builder.addCase(syncVideoProgress.fulfilled, (state, { payload }) => {
      if (!payload.isComplete) return; // only update store when fully watched
      const mod = state.modules.find((m) => m.id === payload.moduleId);
      if (mod?.progress) mod.progress.video_watched = true;
    });
  },
});

export const {
  setActiveModule,
  markModuleComplete,
  patchModuleProgress,
  markVideoWatched,
  clearModules,
} = moduleSlice.actions;

// ─────────────────────────────────────────────────────────────────────────────
// SELECTORS
// ─────────────────────────────────────────────────────────────────────────────

export const selectModules = (state) => state.modules.modules;
export const selectCourseProgress = (state) => state.modules.courseProgress;
export const selectActiveModuleId = (state) => state.modules.activeModuleId;
export const selectModulesLoading = (state) => state.modules.loading;
export const selectModulesError = (state) => state.modules.error;

/** Returns the full active module object (with .progress) */
export const selectActiveModule = (state) => {
  const { modules, activeModuleId } = state.modules;
  return modules.find((m) => m.id === activeModuleId) ?? null;
};

/** Returns completion status for a specific module id */
export const selectIsModuleComplete = (moduleId) => (state) =>
  state.modules.modules.find((m) => m.id === moduleId)?.progress?.is_complete ??
  false;

/** Count of completed modules (drives Header badge) */
export const selectCompletedCount = (state) =>
  state.modules.courseProgress.completedModules;

export default moduleSlice.reducer;

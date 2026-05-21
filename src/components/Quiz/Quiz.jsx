import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy,
  ChevronRight,
  Loader2,
  Lock,
} from "lucide-react";

import {
  lockAnswer,
  nextQuestion,
  submitQuiz,
  selectQuizStatus,
  selectQuizQuestions,
  selectQuizCurrentIndex,
  selectQuizLockedAnswers,
  selectQuizResults,
  selectQuizScore,
  selectQuizPassed,
  selectQuizCorrectCount,
  selectCurrentQuestion,
  selectPassingScore,
} from "../../store/slices/quizSlice.js";

// ─────────────────────────────────────────────────────────────────────────────
// OPTION BUTTON
// States: idle | selected | locked | correct | wrong
// ─────────────────────────────────────────────────────────────────────────────
function OptionButton({ optionKey, text, state, onClick }) {
  const base =
    "w-full flex items-center gap-3 p-3.5 rounded-xl border text-left text-sm transition-all duration-150 focus:outline-none";

  const styles = {
    idle: "border-surface-muted bg-surface hover:border-brand/50 hover:bg-brand/5 text-ink-secondary hover:text-ink-primary cursor-pointer",
    selected: "border-brand bg-brand/10 text-brand cursor-pointer",
    locked:
      "border-surface-muted bg-surface-hover text-ink-muted cursor-not-allowed",
    correct:
      "border-success bg-success-light text-success-text cursor-not-allowed",
    wrong: "border-danger bg-danger-light text-danger-text cursor-not-allowed",
  };

  const circleStyles = {
    idle: "border-surface-muted text-ink-muted",
    selected: "border-brand bg-brand text-surface",
    locked: "border-surface-muted bg-surface-muted text-ink-muted",
    correct: "border-success bg-success text-white",
    wrong: "border-danger bg-danger text-white",
  };

  const CircleContent = () => {
    if (state === "correct") return <CheckCircle2 size={13} />;
    if (state === "wrong") return <XCircle size={13} />;
    if (state === "locked") return <Lock size={11} />;
    return <span>{optionKey}</span>;
  };

  return (
    <button
      className={`${base} ${styles[state]}`}
      onClick={state === "idle" || state === "selected" ? onClick : undefined}
      disabled={state === "locked" || state === "correct" || state === "wrong"}
    >
      <div
        className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all ${circleStyles[state]}`}
      >
        <CircleContent />
      </div>
      <span className="flex-1 leading-snug">{text}</span>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PROGRESS BAR
// ─────────────────────────────────────────────────────────────────────────────
function QuizProgress({ current, total, lockedCount }) {
  const progressPct = Math.round((current / total) * 100);
  const answeredPct = Math.round((lockedCount / total) * 100);

  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="flex-1 h-1.5 bg-surface-border rounded-full overflow-hidden relative">
        {/* Answered (filled) */}
        <div
          className="h-full bg-brand/30 rounded-full absolute inset-0 transition-all duration-500"
          style={{ width: `${answeredPct}%` }}
        />
        {/* Current position marker */}
        <div
          className="h-full bg-brand rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>
      <span className="text-xs text-ink-muted font-medium whitespace-nowrap tabular-nums">
        {current} / {total}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// RESULT SCREEN
// ─────────────────────────────────────────────────────────────────────────────
function QuizResult({
  score,
  total,
  percentage,
  passed,
  passingScore,
  results,
  hasNextModule,
  onNextModule,
}) {
  const [showReview, setShowReview] = useState(false);
  const wrong = total - score;

  return (
    <div className="animate-fade-in space-y-5">
      {/* Score card */}
      <div className="flex flex-col items-center py-6">
        <div
          className={`relative w-28 h-28 rounded-full flex items-center justify-center mb-4 border-2 ${passed ? "bg-brand/10 border-brand" : "bg-danger-light border-danger"}`}
        >
          <div className="text-center">
            <p
              className={`font-syne font-extrabold text-3xl leading-none ${passed ? "text-brand" : "text-danger-text"}`}
            >
              {percentage}%
            </p>
            <p className="text-xs text-ink-muted mt-1">
              {score}/{total}
            </p>
          </div>
          {passed && (
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand flex items-center justify-center">
              <Trophy size={14} className="text-surface" />
            </div>
          )}
        </div>

        <p
          className={`font-syne font-bold text-lg ${passed ? "text-ink-primary" : "text-danger-text"}`}
        >
          {passed ? "Module Passed!" : "Not quite there yet"}
        </p>
        <p className="text-sm text-ink-muted text-center mt-1 max-w-xs leading-relaxed">
          {passed
            ? "Great work — you've demonstrated solid understanding of this topic."
            : `You need ${passingScore}% to pass. Review the material and speak to your supervisor.`}
        </p>
      </div>

      {/* Score bars */}
      <div className="space-y-2 px-2">
        {[
          {
            label: "Correct",
            count: score,
            color: "bg-success",
            textColor: "text-success-text",
          },
          {
            label: "Incorrect",
            count: wrong,
            color: "bg-danger",
            textColor: "text-danger-text",
          },
        ].map(({ label, count, color, textColor }) => (
          <div key={label} className="flex items-center gap-3">
            <span className="text-xs text-ink-muted w-20">{label}</span>
            <div className="flex-1 h-2 bg-surface-border rounded-full overflow-hidden">
              <div
                className={`h-full ${color} rounded-full transition-all duration-700`}
                style={{ width: `${(count / total) * 100}%` }}
              />
            </div>
            <span
              className={`text-xs font-semibold ${textColor} w-5 text-right`}
            >
              {count}
            </span>
          </div>
        ))}
      </div>

      {/* Review toggle */}
      {results?.length > 0 && (
        <button
          onClick={() => setShowReview((v) => !v)}
          className="w-full py-2 text-xs font-semibold text-brand hover:text-brand-dark transition-colors"
        >
          {showReview ? "Hide Review ↑" : "Review Answers ↓"}
        </button>
      )}

      {/* Per-question review */}
      {showReview && results && (
        <div className="space-y-4 animate-fade-in">
          {results.map((r, idx) => {
            const opts = {
              A: r.options?.A,
              B: r.options?.B,
              C: r.options?.C,
              D: r.options?.D,
            };
            return (
              <div
                key={r.questionId}
                className={`p-4 rounded-xl border ${r.isCorrect ? "border-success/30 bg-success-light/50" : "border-danger/30 bg-danger-light/50"}`}
              >
                <p className="text-xs font-semibold text-ink-muted mb-2">
                  Q{idx + 1}
                </p>
                <p className="text-sm font-medium text-ink-primary mb-3 leading-snug">
                  {r.questionText}
                </p>

                <div className="space-y-1.5">
                  {Object.entries(opts).map(([key, text]) => {
                    const isCorrect = key === r.correctOption;
                    const isSelected = key === r.selectedOption;
                    const showState = isCorrect
                      ? "correct"
                      : isSelected && !isCorrect
                        ? "wrong"
                        : "idle";
                    return (
                      <OptionButton
                        key={key}
                        optionKey={key}
                        text={text}
                        state={showState}
                      />
                    );
                  })}
                </div>

                {r.explanation && (
                  <div className="mt-3 p-2.5 bg-surface/80 border-l-2 border-brand rounded-r-lg">
                    <p className="text-xs font-semibold text-brand mb-0.5">
                      Explanation
                    </p>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      {r.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        {hasNextModule && (
          <button
            onClick={onNextModule}
            className="flex-1 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
          >
            Next Module <ChevronRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN QUIZ COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function Quiz({ moduleId, hasNextModule, onNextModule }) {
  const dispatch = useDispatch();

  const status = useSelector(selectQuizStatus);
  const questions = useSelector(selectQuizQuestions);
  const currentIndex = useSelector(selectQuizCurrentIndex);
  const lockedAnswers = useSelector(selectQuizLockedAnswers);
  const results = useSelector(selectQuizResults);
  const scorePercent = useSelector(selectQuizScore);
  const passed = useSelector(selectQuizPassed);
  const correctCount = useSelector(selectQuizCorrectCount);
  const currentQ = useSelector(selectCurrentQuestion);
  const passingScore = useSelector(selectPassingScore);

  // Local — transient selection before locking
  const [pendingOption, setPendingOption] = useState(null);

  // Reset pending when moving to a new question
  useEffect(() => {
    setPendingOption(null);
  }, [currentIndex]);

  const totalQuestions = questions.length;
  const lockedCount = Object.keys(lockedAnswers).length;
  const currentLockedOpt = currentQ
    ? (lockedAnswers[currentQ.id] ?? null)
    : null;
  const isCurrentLocked = currentLockedOpt !== null;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  // Build option list from flat columns
  const getOptions = (q) => [
    { key: "A", text: q.option_a },
    { key: "B", text: q.option_b },
    { key: "C", text: q.option_c },
    { key: "D", text: q.option_d },
  ];

  const getOptionState = (optionKey) => {
    if (isCurrentLocked) {
      return optionKey === currentLockedOpt ? "locked" : "idle";
    }
    return optionKey === pendingOption ? "selected" : "idle";
  };

  const handleSelect = (optionKey) => {
    if (isCurrentLocked) return;
    setPendingOption(optionKey);
  };

  const handleLockAnswer = () => {
    if (!pendingOption || isCurrentLocked) return;

    dispatch(
      lockAnswer({ questionId: currentQ.id, selectedOption: pendingOption }),
    );

    // If this is the last question → auto-submit
    if (isLastQuestion) {
      // Small delay so the locked state renders first
      setTimeout(() => dispatch(submitQuiz()), 300);
    }
  };

  const handleNext = () => {
    dispatch(nextQuestion());
  };

  // ── Loading ──────────────────────────────────────────────────────────────
  if (status === "loading") {
    return (
      <div className="card p-8 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-ink-muted">Starting quiz…</p>
        </div>
      </div>
    );
  }

  // ── Submitting ───────────────────────────────────────────────────────────
  if (status === "submitting") {
    return (
      <div className="card p-8 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={28} className="text-brand animate-spin" />
          <p className="text-sm text-ink-muted">Submitting your answers…</p>
        </div>
      </div>
    );
  }

  // ── Error ────────────────────────────────────────────────────────────────
  if (status === "error") {
    return (
      <div className="card p-5">
        <div className="text-center py-4">
          <p className="text-sm text-danger-text font-medium mb-3">
            Something went wrong submitting your quiz.
          </p>
          <button
            onClick={() => dispatch(submitQuiz())}
            className="btn-secondary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ── Done — results screen ────────────────────────────────────────────────
  if (status === "done") {
    return (
      <div className="card p-5">
        <QuizResult
          score={correctCount}
          total={totalQuestions}
          percentage={scorePercent}
          passed={passed}
          passingScore={passingScore}
          results={results}
          hasNextModule={hasNextModule && passed}
          onNextModule={onNextModule}
        />
      </div>
    );
  }

  // ── Active — question-by-question ────────────────────────────────────────
  if (!currentQ) return null;

  return (
    <div className="card p-5 animate-fade-in">
      <div className="section-label mb-4">Quiz</div>

      <QuizProgress
        current={currentIndex + 1}
        total={totalQuestions}
        lockedCount={lockedCount}
      />

      {/* Question text */}
      <p className="font-syne font-semibold text-base text-ink-primary leading-snug mb-5">
        Q{currentIndex + 1}. {currentQ.question_text}
      </p>

      {/* Options */}
      <div className="space-y-2.5 mb-5">
        {getOptions(currentQ).map(({ key, text }) => (
          <OptionButton
            key={key}
            optionKey={key}
            text={text}
            state={getOptionState(key)}
            onClick={() => handleSelect(key)}
          />
        ))}
      </div>

      {/* Locked confirmation */}
      {isCurrentLocked && (
        <div className="animate-fade-in mb-5 flex items-center gap-2 p-3 bg-surface-hover border border-surface-muted rounded-lg">
          <Lock size={13} className="text-ink-muted flex-shrink-0" />
          <p className="text-xs text-ink-muted">
            Answer locked —{" "}
            <span className="font-semibold text-ink-secondary">
              Option {currentLockedOpt}
            </span>{" "}
            selected.
            {isLastQuestion ? " Submitting…" : " Move to the next question."}
          </p>
        </div>
      )}

      {/* Action button */}
      <div className="flex justify-end">
        {
          !isCurrentLocked ? (
            <button
              disabled={!pendingOption}
              onClick={handleLockAnswer}
              className="flex items-center gap-2 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Lock size={13} />
              Lock Answer
            </button>
          ) : !isLastQuestion ? (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150"
            >
              Next Question <ArrowRight size={14} />
            </button>
          ) : null /* submitting state takes over for last question */
        }
      </div>
    </div>
  );
}

// import {
//   CheckCircle2,
//   XCircle,
//   ArrowRight,
//   RotateCcw,
//   Trophy,
//   ChevronRight,
// } from "lucide-react";

// // ── Option button ────────────────────────────────────────────────────────────
// function OptionButton({ label, text, state, onClick }) {
//   const baseClass =
//     "w-full flex items-center gap-3 p-3.5 rounded-xl border text-left text-sm transition-all duration-150 focus:outline-none";

//   const stateClass = {
//     idle: "border-surface-muted bg-surface hover:border-brand/50 hover:bg-brand/5 text-ink-secondary hover:text-ink-primary",
//     selected: "border-brand bg-brand/10 text-brand",
//     correct: "border-success bg-success-light text-success-text",
//     wrong: "border-danger bg-danger-light text-danger-text",
//   }[state];

//   const circleClass = {
//     idle: "border-surface-muted text-ink-muted",
//     selected: "border-brand bg-brand text-surface",
//     correct: "border-success bg-success text-white",
//     wrong: "border-danger bg-danger text-white",
//   }[state];

//   return (
//     <button className={`${baseClass} ${stateClass}`} onClick={onClick}>
//       <div
//         className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all duration-150 ${circleClass}`}
//       >
//         {state === "correct" ? (
//           <CheckCircle2 size={14} />
//         ) : state === "wrong" ? (
//           <XCircle size={14} />
//         ) : (
//           label
//         )}
//       </div>
//       <span className="flex-1 leading-snug">{text}</span>
//     </button>
//   );
// }

// // ── Progress bar ─────────────────────────────────────────────────────────────
// function QuizProgress({ current, total }) {
//   const percent = Math.round((current / total) * 100);
//   return (
//     <div className="flex items-center gap-3 mb-6">
//       <div className="flex-1 h-1.5 bg-surface-border rounded-full overflow-hidden">
//         <div
//           className="h-full bg-brand rounded-full transition-all duration-500 ease-out"
//           style={{ width: `${percent}%` }}
//         />
//       </div>
//       <span className="text-xs text-ink-muted font-medium whitespace-nowrap">
//         {current} / {total}
//       </span>
//     </div>
//   );
// }

// // ── Result screen ─────────────────────────────────────────────────────────────
// function QuizResult({
//   score,
//   total,
//   percentage,
//   passed,
//   onRetry,
//   onNextModule,
//   hasNextModule,
// }) {
//   const correct = score;
//   const wrong = total - score;

//   return (
//     <div className="animate-fade-in">
//       {/* Score circle */}
//       <div className="flex flex-col items-center py-6">
//         <div
//           className={`relative w-28 h-28 rounded-full flex items-center justify-center mb-4 ${passed ? "bg-brand/10 border-2 border-brand" : "bg-danger-light border-2 border-danger"}`}
//         >
//           <div className="text-center">
//             <p
//               className={`font-syne font-extrabold text-3xl leading-none ${passed ? "text-brand" : "text-danger-text"}`}
//             >
//               {percentage}%
//             </p>
//             <p className="text-xs text-ink-muted mt-1">
//               {score}/{total}
//             </p>
//           </div>
//           {passed && (
//             <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand flex items-center justify-center">
//               <Trophy size={14} className="text-surface" />
//             </div>
//           )}
//         </div>
//         <p
//           className={`font-syne font-bold text-lg ${passed ? "text-ink-primary" : "text-danger-text"}`}
//         >
//           {passed ? "Module Passed!" : "Not quite there yet"}
//         </p>
//         <p className="text-sm text-ink-muted text-center mt-1 max-w-xs">
//           {passed
//             ? "Great work — you've demonstrated a solid understanding of this topic."
//             : "Review the module material and give it another try. You need 70% to pass."}
//         </p>
//       </div>

//       {/* Score breakdown */}
//       <div className="space-y-2 mb-6 px-2">
//         <div className="flex items-center gap-3">
//           <span className="text-xs text-ink-muted w-20">Correct</span>
//           <div className="flex-1 h-2 bg-surface-border rounded-full overflow-hidden">
//             <div
//               className="h-full bg-success rounded-full transition-all duration-700"
//               style={{ width: `${(correct / total) * 100}%` }}
//             />
//           </div>
//           <span className="text-xs font-semibold text-success-text w-5 text-right">
//             {correct}
//           </span>
//         </div>
//         <div className="flex items-center gap-3">
//           <span className="text-xs text-ink-muted w-20">Incorrect</span>
//           <div className="flex-1 h-2 bg-surface-border rounded-full overflow-hidden">
//             <div
//               className="h-full bg-danger rounded-full transition-all duration-700"
//               style={{ width: `${(wrong / total) * 100}%` }}
//             />
//           </div>
//           <span className="text-xs font-semibold text-danger-text w-5 text-right">
//             {wrong}
//           </span>
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="flex gap-2">
//         <button
//           onClick={onRetry}
//           className="btn-secondary flex-1 flex items-center justify-center gap-1.5"
//         >
//           <RotateCcw size={14} /> Retry
//         </button>
//         {hasNextModule && (
//           <button
//             onClick={onNextModule}
//             className="flex-1 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-1.5"
//           >
//             Next Module <ChevronRight size={14} />
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

// // ── Main Quiz component ──────────────────────────────────────────────────────
// export default function Quiz({ quiz, hasNextModule, onNextModule }) {
//   const {
//     currentIndex,
//     selected,
//     submitted,
//     isDone,
//     score,
//     percentage,
//     passed,
//     currentQuestion,
//     totalQuestions,
//     selectOption,
//     submit,
//     next,
//     reset,
//   } = quiz;

//   if (isDone) {
//     return (
//       <div className="card p-5">
//         <QuizResult
//           score={score}
//           total={totalQuestions}
//           percentage={percentage}
//           passed={passed}
//           onRetry={reset}
//           onNextModule={onNextModule}
//           hasNextModule={hasNextModule}
//         />
//       </div>
//     );
//   }

//   const getOptionState = (i) => {
//     if (!submitted) return selected === i ? "selected" : "idle";
//     if (i === currentQuestion.ans) return "correct";
//     if (i === selected) return "wrong";
//     return "idle";
//   };

//   const labels = ["A", "B", "C", "D"];

//   return (
//     <div className="card p-5 animate-fade-in">
//       <div className="section-label mb-4">Quiz</div>
//       <QuizProgress current={currentIndex + 1} total={totalQuestions} />

//       {/* Question */}
//       <p className="font-syne font-semibold text-base text-ink-primary leading-snug mb-5">
//         Q{currentIndex + 1}. {currentQuestion.q}
//       </p>

//       {/* Options */}
//       <div className="space-y-2.5 mb-5">
//         {currentQuestion.opts.map((opt, i) => (
//           <OptionButton
//             key={i}
//             label={labels[i]}
//             text={opt}
//             state={getOptionState(i)}
//             onClick={() => selectOption(i)}
//           />
//         ))}
//       </div>

//       {/* Explanation */}
//       {submitted && (
//         <div className="animate-fade-in mb-5 p-3.5 bg-surface border-l-2 border-brand rounded-r-lg">
//           <p className="text-xs font-semibold text-brand mb-1">Explanation</p>
//           <p className="text-sm text-ink-muted leading-relaxed">
//             {currentQuestion.exp}
//           </p>
//         </div>
//       )}

//       {/* Actions */}
//       <div className="flex justify-end">
//         {!submitted ? (
//           <button
//             className="flex items-center gap-2 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
//             disabled={selected === null}
//             onClick={submit}
//           >
//             Submit Answer
//           </button>
//         ) : (
//           <button
//             className="flex items-center gap-2 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150"
//             onClick={next}
//           >
//             {currentIndex < totalQuestions - 1
//               ? "Next Question"
//               : "See Results"}
//             <ArrowRight size={14} />
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

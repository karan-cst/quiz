import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy, ChevronRight } from "lucide-react";

// ── Option button ────────────────────────────────────────────────────────────
function OptionButton({ label, text, state, onClick }) {
  const baseClass = "w-full flex items-center gap-3 p-3.5 rounded-xl border text-left text-sm transition-all duration-150 focus:outline-none";

  const stateClass = {
    idle: "border-surface-muted bg-surface hover:border-brand/50 hover:bg-brand/5 text-ink-secondary hover:text-ink-primary",
    selected: "border-brand bg-brand/10 text-brand",
    correct: "border-success bg-success-light text-success-text",
    wrong: "border-danger bg-danger-light text-danger-text",
  }[state];

  const circleClass = {
    idle: "border-surface-muted text-ink-muted",
    selected: "border-brand bg-brand text-surface",
    correct: "border-success bg-success text-white",
    wrong: "border-danger bg-danger text-white",
  }[state];

  return (
    <button className={`${baseClass} ${stateClass}`} onClick={onClick}>
      <div className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all duration-150 ${circleClass}`}>
        {state === "correct" ? <CheckCircle2 size={14} /> : state === "wrong" ? <XCircle size={14} /> : label}
      </div>
      <span className="flex-1 leading-snug">{text}</span>
    </button>
  );
}

// ── Progress bar ─────────────────────────────────────────────────────────────
function QuizProgress({ current, total }) {
  const percent = Math.round(((current) / total) * 100);
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="flex-1 h-1.5 bg-surface-border rounded-full overflow-hidden">
        <div
          className="h-full bg-brand rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="text-xs text-ink-muted font-medium whitespace-nowrap">
        {current} / {total}
      </span>
    </div>
  );
}

// ── Result screen ─────────────────────────────────────────────────────────────
function QuizResult({ score, total, percentage, passed, onRetry, onNextModule, hasNextModule }) {
  const correct = score;
  const wrong = total - score;

  return (
    <div className="animate-fade-in">
      {/* Score circle */}
      <div className="flex flex-col items-center py-6">
        <div className={`relative w-28 h-28 rounded-full flex items-center justify-center mb-4 ${passed ? "bg-brand/10 border-2 border-brand" : "bg-danger-light border-2 border-danger"}`}>
          <div className="text-center">
            <p className={`font-syne font-extrabold text-3xl leading-none ${passed ? "text-brand" : "text-danger-text"}`}>
              {percentage}%
            </p>
            <p className="text-xs text-ink-muted mt-1">{score}/{total}</p>
          </div>
          {passed && (
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand flex items-center justify-center">
              <Trophy size={14} className="text-surface" />
            </div>
          )}
        </div>
        <p className={`font-syne font-bold text-lg ${passed ? "text-ink-primary" : "text-danger-text"}`}>
          {passed ? "Module Passed!" : "Not quite there yet"}
        </p>
        <p className="text-sm text-ink-muted text-center mt-1 max-w-xs">
          {passed
            ? "Great work — you've demonstrated a solid understanding of this topic."
            : "Review the module material and give it another try. You need 70% to pass."}
        </p>
      </div>

      {/* Score breakdown */}
      <div className="space-y-2 mb-6 px-2">
        <div className="flex items-center gap-3">
          <span className="text-xs text-ink-muted w-20">Correct</span>
          <div className="flex-1 h-2 bg-surface-border rounded-full overflow-hidden">
            <div className="h-full bg-success rounded-full transition-all duration-700" style={{ width: `${(correct / total) * 100}%` }} />
          </div>
          <span className="text-xs font-semibold text-success-text w-5 text-right">{correct}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-ink-muted w-20">Incorrect</span>
          <div className="flex-1 h-2 bg-surface-border rounded-full overflow-hidden">
            <div className="h-full bg-danger rounded-full transition-all duration-700" style={{ width: `${(wrong / total) * 100}%` }} />
          </div>
          <span className="text-xs font-semibold text-danger-text w-5 text-right">{wrong}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button onClick={onRetry} className="btn-secondary flex-1 flex items-center justify-center gap-1.5">
          <RotateCcw size={14} /> Retry
        </button>
        {hasNextModule && (
          <button
            onClick={onNextModule}
            className="flex-1 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-1.5"
          >
            Next Module <ChevronRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

// ── Main Quiz component ──────────────────────────────────────────────────────
export default function Quiz({ quiz, hasNextModule, onNextModule }) {
  const {
    currentIndex, selected, submitted, isDone,
    score, percentage, passed, currentQuestion, totalQuestions,
    selectOption, submit, next, reset,
  } = quiz;

  if (isDone) {
    return (
      <div className="card p-5">
        <QuizResult
          score={score}
          total={totalQuestions}
          percentage={percentage}
          passed={passed}
          onRetry={reset}
          onNextModule={onNextModule}
          hasNextModule={hasNextModule}
        />
      </div>
    );
  }

  const getOptionState = (i) => {
    if (!submitted) return selected === i ? "selected" : "idle";
    if (i === currentQuestion.ans) return "correct";
    if (i === selected) return "wrong";
    return "idle";
  };

  const labels = ["A", "B", "C", "D"];

  return (
    <div className="card p-5 animate-fade-in">
      <div className="section-label mb-4">Quiz</div>
      <QuizProgress current={currentIndex + 1} total={totalQuestions} />

      {/* Question */}
      <p className="font-syne font-semibold text-base text-ink-primary leading-snug mb-5">
        Q{currentIndex + 1}. {currentQuestion.q}
      </p>

      {/* Options */}
      <div className="space-y-2.5 mb-5">
        {currentQuestion.opts.map((opt, i) => (
          <OptionButton
            key={i}
            label={labels[i]}
            text={opt}
            state={getOptionState(i)}
            onClick={() => selectOption(i)}
          />
        ))}
      </div>

      {/* Explanation */}
      {submitted && (
        <div className="animate-fade-in mb-5 p-3.5 bg-surface border-l-2 border-brand rounded-r-lg">
          <p className="text-xs font-semibold text-brand mb-1">Explanation</p>
          <p className="text-sm text-ink-muted leading-relaxed">{currentQuestion.exp}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end">
        {!submitted ? (
          <button
            className="flex items-center gap-2 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={selected === null}
            onClick={submit}
          >
            Submit Answer
          </button>
        ) : (
          <button
            className="flex items-center gap-2 py-2.5 px-5 bg-brand text-surface font-syne font-bold text-sm rounded-lg hover:bg-brand-dark active:scale-[0.98] transition-all duration-150"
            onClick={next}
          >
            {currentIndex < totalQuestions - 1 ? "Next Question" : "See Results"}
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

import { PlayCircle, CheckCircle2, BookOpen } from "lucide-react";
import VideoPlayer from "../VideoPlayer/VideoPlayer";
import Transcript from "../Transcript/Transcript";
import Quiz from "../Quiz/Quiz";
import { useQuiz } from "../../hooks/useQuiz";

export default function ModuleView({
  mod,
  isComplete,
  onComplete,
  onNextModule,
  hasNextModule,
}) {
  const quiz = useQuiz(mod.questions);

  const handleStartQuiz = () => {
    quiz.start();
    // scroll to quiz section on mobile
    setTimeout(() => {
      document
        .getElementById("quiz-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleNextModule = () => {
    if (!isComplete) onComplete(mod.id);
    quiz.reset();
    onNextModule();
  };

  // Also mark complete when quiz finishes successfully
  const handleQuizDone = () => {
    if (quiz.isDone && quiz.passed && !isComplete) {
      onComplete(mod.id);
    }
  };

  // Call onComplete when quiz transitions to done+passed
  if (quiz.isDone && quiz.passed && !isComplete) {
    onComplete(mod.id);
  }

  return (
    <div className="animate-fade-in">
      {/* Module header */}
      <div className="mb-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-brand bg-brand/10 border border-brand/20 rounded-full px-2.5 py-0.5">
              Module {mod.id}
            </span>
            {isComplete && (
              <span className="flex items-center gap-1 text-xs font-semibold text-success-text bg-success-light border border-success/20 rounded-full px-2.5 py-0.5">
                <CheckCircle2 size={11} /> Complete
              </span>
            )}
          </div>
        </div>
        <h1 className="font-syne font-bold text-xl sm:text-2xl text-ink-primary leading-tight mb-1.5">
          {mod.title}
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">{mod.desc}</p>
      </div>

      {/* Video */}
      <VideoPlayer
        label={mod.videoLabel}
        duration={mod.duration}
        moduleId={mod.id}
        videoSrc="../../public/video.mp4"
      />

      {/* Transcript */}
      <Transcript text={mod.transcript} />

      {/* Start Quiz CTA / Quiz */}
      <div id="quiz-section">
        {!quiz.isActive && !quiz.isDone ? (
          <div className="card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center flex-shrink-0">
                <BookOpen size={18} className="text-brand" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink-primary">
                  Ready for the quiz?
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  {mod.questions.length} questions · Pass with 70%
                </p>
              </div>
            </div>
            <button
              onClick={handleStartQuiz}
              className="flex items-center gap-2 py-3 px-6 bg-brand text-surface font-syne font-bold text-sm rounded-xl hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 w-full sm:w-auto justify-center"
            >
              <PlayCircle size={16} />
              Start Quiz
            </button>
          </div>
        ) : (
          <Quiz
            quiz={quiz}
            hasNextModule={hasNextModule}
            onNextModule={handleNextModule}
          />
        )}
      </div>
    </div>
  );
}

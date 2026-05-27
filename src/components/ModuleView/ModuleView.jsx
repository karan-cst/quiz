import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PlayCircle, CheckCircle2, BookOpen, Lock } from "lucide-react";

import VideoPlayer from "../VideoPlayer/VideoPlayer";
import Transcript from "../Transcript/Transcript";
import Quiz from "../Quiz/Quiz";

import {
  startQuiz,
  resetQuiz,
  selectQuizStatus,
  selectQuizTotalQ,
} from "../../store/slices/quizSlice.js";
import { syncVideoProgress } from "../../store/slices/moduleSlice.js";
import { MAX_ATTEMPTS } from "../../store/slices/quizSlice.js";

export default function ModuleView({ mod, hasNextModule, onNextModule }) {
  const dispatch = useDispatch();
  const quizStatus = useSelector(selectQuizStatus);
  const totalQ = useSelector(selectQuizTotalQ);

  const progress = mod.progress;
  const isComplete = progress?.is_complete ?? false;
  const totalAttempts = progress?.total_attempts ?? 0;

  // Has the user used all their attempts?
  const hasExhaustedAttempts = totalAttempts >= MAX_ATTEMPTS;

  // Is the quiz currently in a non-idle state?
  const quizIsActive = ["loading", "active", "submitting", "done"].includes(
    quizStatus,
  );

  // Reset quiz slice whenever we land on a fresh module
  useEffect(() => {
    return () => {
      // Clean up on unmount (when key changes due to module switch)
    };
  }, []);

  const handleStartQuiz = () => {
    dispatch(startQuiz(mod.id));
    setTimeout(() => {
      document
        .getElementById("quiz-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const handleNextModule = () => {
    dispatch(resetQuiz());
    onNextModule();
  };

  const handleVideoProgress = ({ watchedSeconds, isComplete: vidComplete }) => {
    dispatch(
      syncVideoProgress({
        moduleId: mod.id,
        watchedSeconds,
        isComplete: vidComplete,
      }),
    );
  };

  // ── Quiz CTA states ────────────────────────────────────────────────────────
  const renderQuizSection = () => {
    // Quiz is in flight or done — show the Quiz component
    if (quizIsActive) {
      return (
        <Quiz
          moduleId={mod.id}
          hasNextModule={hasNextModule}
          onNextModule={handleNextModule}
        />
      );
    }

    // Already attempted and exhausted — show locked state
    if (hasExhaustedAttempts && !isComplete) {
      return (
        <div className="card p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-danger-light border border-danger/20 flex items-center justify-center flex-shrink-0">
            <Lock size={18} className="text-danger-text" />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink-primary">
              Quiz Attempted
            </p>
            <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
              You've used your attempt for this module. Best score:{" "}
              <span className="text-brand font-semibold">
                {progress?.best_score_percent ?? 0}%
              </span>
            </p>
          </div>
        </div>
      );
    }

    // Passed — show completed state with next module button
    if (isComplete) {
      return (
        <div className="card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 rounded-xl bg-success-light border border-success/20 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 size={18} className="text-success-text" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-primary">
                Module Complete!
              </p>
              <p className="text-xs text-ink-muted mt-0.5">
                Score:{" "}
                <span className="text-brand font-semibold">
                  {progress?.best_score_percent ?? 0}%
                </span>
              </p>
            </div>
          </div>
          {hasNextModule && (
            <button
              onClick={handleNextModule}
              className="flex items-center gap-2 py-3 px-6 bg-brand text-surface font-syne font-bold text-sm rounded-xl hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 w-full sm:w-auto justify-center"
            >
              Next Module →
            </button>
          )}
        </div>
      );
    }

    // Default — Start Quiz CTA
    return (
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
              {mod.question_count ?? "?"} questions · Pass with{" "}
              {mod.passing_score ?? 70}%
              {hasExhaustedAttempts ? " · 1 attempt only" : ""}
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
    );
  };
  return (
    <div className="animate-fade-in">
      {/* Module header */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-brand bg-brand/10 border border-brand/20 rounded-full px-2.5 py-0.5">
            Module {mod.order_index}
          </span>
          {isComplete && (
            <span className="flex items-center gap-1 text-xs font-semibold text-success-text bg-success-light border border-success/20 rounded-full px-2.5 py-0.5">
              <CheckCircle2 size={11} /> Complete
            </span>
          )}
        </div>
        <h1 className="font-syne font-bold text-xl sm:text-2xl text-ink-primary leading-tight mb-1.5">
          {mod.title}
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          {mod.description}
        </p>
      </div>

      {/* Video */}
      <VideoPlayer
        label={mod.title}
        duration={mod.video_duration_label}
        moduleId={mod.id}
        onProgress={handleVideoProgress}
        videoSrc={mod.video_url}
        resumeFrom={mod?.progress?.video_progress_secs}
      />

      {/* Transcript */}
      {mod.transcript && <Transcript text={mod.transcript} />}

      {/* Quiz section */}
      <div id="quiz-section">{renderQuizSection()}</div>
    </div>
  );
}

// import { PlayCircle, CheckCircle2, BookOpen } from "lucide-react";
// import VideoPlayer from "../VideoPlayer/VideoPlayer";
// import Transcript from "../Transcript/Transcript";
// import Quiz from "../Quiz/Quiz";
// import { useQuiz } from "../../hooks/useQuiz";
// import api from "../../services/api";
// import { useEffect, useState } from "react";

// export default function ModuleView({
//   mod,
//   isComplete,
//   onComplete,
//   onNextModule,
//   hasNextModule,
// }) {
//   let quiz = useQuiz(mod);

//   const handleStartQuiz = () => {
//     quiz.start();
//     // scroll to quiz section on mobile
//     setTimeout(() => {
//       document
//         .getElementById("quiz-section")
//         ?.scrollIntoView({ behavior: "smooth", block: "start" });
//     }, 100);
//   };

//   const handleNextModule = () => {
//     if (!isComplete) onComplete(mod.id);
//     quiz.reset();
//     onNextModule();
//   };

//   // Also mark complete when quiz finishes successfully
//   const handleQuizDone = () => {
//     if (quiz.isDone && quiz.passed && !isComplete) {
//       onComplete(mod.id);
//     }
//   };

//   // // Call onComplete when quiz transitions to done+passed
//   if (quiz.isDone && quiz.passed && !isComplete) {
//     onComplete(mod.id);
//   }

//   return (
//     <div className="animate-fade-in">
//       {/* Module header */}
//       <div className="mb-5">
//         <div className="flex items-start justify-between gap-3 mb-2">
//           <div className="flex items-center gap-2">
//             <span className="text-xs font-semibold text-brand bg-brand/10 border border-brand/20 rounded-full px-2.5 py-0.5">
//               Module {mod.id}
//             </span>
//             {isComplete && (
//               <span className="flex items-center gap-1 text-xs font-semibold text-success-text bg-success-light border border-success/20 rounded-full px-2.5 py-0.5">
//                 <CheckCircle2 size={11} /> Complete
//               </span>
//             )}
//           </div>
//         </div>
//         <h1 className="font-syne font-bold text-xl sm:text-2xl text-ink-primary leading-tight mb-1.5">
//           {mod.title}
//         </h1>
//         <p className="text-sm text-ink-muted leading-relaxed">{mod.desc}</p>
//       </div>

//       {/* Video */}
//       <VideoPlayer
//         label={mod.videoLabel}
//         duration={mod.duration}
//         moduleId={mod.id}
//         videoSrc="../../public/video.mp4"
//       />

//       <Transcript text={mod?.transcript} />

//       <div id="quiz-section">
//         {!quiz.isActive && !quiz.isDone ? (
//           <div className="card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
//             <div className="flex items-center gap-3 flex-1">
//               <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center flex-shrink-0">
//                 <BookOpen size={18} className="text-brand" />
//               </div>
//               <div>
//                 <p className="text-sm font-semibold text-ink-primary">
//                   Ready for the quiz?
//                 </p>
//                 <p className="text-xs text-ink-muted mt-0.5">
//                   {quiz.length} questions · Pass with 70%
//                 </p>
//               </div>
//             </div>
//             <button
//               onClick={handleStartQuiz}
//               className="flex items-center gap-2 py-3 px-6 bg-brand text-surface font-syne font-bold text-sm rounded-xl hover:bg-brand-dark active:scale-[0.98] transition-all duration-150 w-full sm:w-auto justify-center"
//             >
//               <PlayCircle size={16} />
//               Start Quiz
//             </button>
//           </div>
//         ) : (
//           <Quiz
//             quiz={quiz}
//             hasNextModule={hasNextModule}
//             onNextModule={handleNextModule}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

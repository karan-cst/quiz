import { useState, useRef, useCallback, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
} from "lucide-react";

const SAVE_INTERVAL_SECS = 10;

export default function VideoPlayer({
  label,
  duration,
  moduleId,
  videoSrc,
  resumeFrom = 0,
  onProgress,
}) {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [totalTime, setTotalTime] = useState(duration || "0:00");
  const [isEnded, setIsEnded] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [hasResumed, setHasResumed] = useState(false);

  const lastSavedRef = useRef(0);
  const hideTimerRef = useRef(null);

  const gradients = [
    "from-blue-900/40 via-surface-card to-surface-card",
    "from-violet-900/40 via-surface-card to-surface-card",
    "from-emerald-900/40 via-surface-card to-surface-card",
    "from-orange-900/40 via-surface-card to-surface-card",
    "from-cyan-900/40 via-surface-card to-surface-card",
    "from-pink-900/40 via-surface-card to-surface-card",
    "from-amber-900/40 via-surface-card to-surface-card",
  ];
  // const gradient = gradients[(moduleId - 1) % gradients.length];
  const gradient = "from-blue-900/40 via-surface-card to-surface-card";

  const accents = [
    "#3B82F6",
    "#8B5CF6",
    "#10B981",
    "#F97316",
    "#06B6D4",
    "#EC4899",
    "#F59E0B",
  ];
  // const accent = accents[(moduleId - 1) % accents.length];
  const accent = "#0452A0";

  const fmt = (secs) => {
    if (!secs || isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  };

  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    clearTimeout(hideTimerRef.current);
    if (isPlaying) {
      hideTimerRef.current = setTimeout(() => setShowControls(false), 3000);
    }
  }, [isPlaying]);

  // ── Save on component unmount ────────────────────────────────────────────
  // Fires when user clicks a different module in the sidebar
  useEffect(() => {
    return () => {
      const v = videoRef.current;
      if (!v || !onProgress || v.currentTime <= 0) return;
      if (v.currentTime > lastSavedRef.current) {
        onProgress({
          watchedSeconds: Math.floor(v.currentTime),
          isComplete: false,
        });
      }
    };
  }, [onProgress]);

  // ── Save when tab is hidden ──────────────────────────────────────────────
  // Fires when user closes tab, switches tab, or minimises browser
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        const v = videoRef.current;
        if (!v || !onProgress || v.currentTime <= 0) return;
        if (v.currentTime > lastSavedRef.current) {
          onProgress({
            watchedSeconds: Math.floor(v.currentTime),
            isComplete: false,
          });
          lastSavedRef.current = v.currentTime;
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [onProgress]);

  // ── Seek to saved position once metadata loads ───────────────────────────
  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (!v) return;
    setTotalTime(fmt(v.duration));

    // resumeFrom > 0 and not within last 2 seconds (so we don't resume at the very end)
    if (!hasResumed && resumeFrom > 0 && resumeFrom < v.duration - 2) {
      v.currentTime = resumeFrom;
      setHasResumed(true);
    }
  };

  // ── Time update — progress bar + throttled save every 10s ───────────────
  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;

    const secs = v.currentTime;
    setProgress((secs / v.duration) * 100);
    setCurrentTime(fmt(secs));

    if (onProgress && secs - lastSavedRef.current >= SAVE_INTERVAL_SECS) {
      lastSavedRef.current = secs;
      onProgress({ watchedSeconds: Math.floor(secs), isComplete: false });
    }
  };

  // ── Video ended — mark fully watched ────────────────────────────────────
  const handleEnded = () => {
    setIsPlaying(false);
    setIsEnded(true);
    setShowControls(true);
    clearTimeout(hideTimerRef.current);

    if (onProgress && videoRef.current) {
      onProgress({
        watchedSeconds: Math.floor(videoRef.current.duration),
        isComplete: true,
      });
      lastSavedRef.current = videoRef.current.duration;
    }
  };

  // ── Play / Pause ─────────────────────────────────────────────────────────
  const togglePlay = (e) => {
    e?.stopPropagation();
    const v = videoRef.current;
    if (!v) return;

    if (isEnded) {
      v.currentTime = 0;
      setIsEnded(false);
      lastSavedRef.current = 0;
    }

    if (isPlaying) {
      v.pause();
      // Save immediately on pause
      if (onProgress) {
        onProgress({
          watchedSeconds: Math.floor(v.currentTime),
          isComplete: false,
        });
        lastSavedRef.current = v.currentTime;
      }
    } else {
      v.play();
    }
  };

  const toggleMute = (e) => {
    e?.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    document.fullscreenElement
      ? document.exitFullscreen()
      : v.requestFullscreen?.();
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    v.currentTime = ((e.clientX - rect.left) / rect.width) * v.duration;
  };

  return (
    <div className="card overflow-hidden mb-5">
      <div
        className={`relative h-48 sm:h-64 md:h-96 bg-gradient-to-br ${gradient} group`}
        onMouseMove={resetHideTimer}
        onMouseLeave={() => isPlaying && setShowControls(false)}
        onTouchStart={resetHideTimer}
      >
        {/* Video element */}
        <video
          ref={videoRef}
          src={`../../../public/video/${videoSrc}`}
          className="absolute inset-0 w-full h-full object-cover"
          preload="metadata"
          playsInline
          onClick={togglePlay}
          onPlay={() => {
            setIsPlaying(true);
            setIsEnded(false);
            resetHideTimer();
          }}
          onPause={() => {
            setIsPlaying(false);
            setShowControls(true);
          }}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
        />

        {/* Grid overlay when paused */}
        {!isPlaying && (
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#E6EDF3 1px, transparent 1px), linear-gradient(90deg, #E6EDF3 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        )}

        {/* Center play button */}
        {!isPlaying && (
          <div
            className="absolute inset-0 flex items-center justify-center cursor-pointer z-10"
            onClick={togglePlay}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-150"
              style={{ background: accent }}
            >
              {isEnded ? (
                <RotateCcw size={22} className="text-white" />
              ) : (
                <Play size={22} className="text-white" fill="white" />
              )}
            </div>
          </div>
        )}

        {/* Resume badge */}
        {hasResumed && !isPlaying && resumeFrom > 0 && (
          <div className="absolute top-3 left-3 z-20 bg-black/70 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 rounded-full font-medium flex items-center gap-1.5 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            Resumed from {fmt(resumeFrom)}
          </div>
        )}

        {/* Duration badge */}
        <div className="absolute top-3 right-3 z-20 bg-black/60 backdrop-blur-sm text-white/70 text-xs px-2 py-1 rounded-md font-medium flex items-center gap-1.5 pointer-events-none">
          <Volume2 size={11} />
          {duration}
        </div>

        {/* Bottom controls */}
        <div
          className={`absolute bottom-0 left-0 right-0 px-3 pb-2.5 pt-8 bg-gradient-to-t from-black/80 to-transparent z-20 transition-opacity duration-300 ${showControls || !isPlaying ? "opacity-100" : "opacity-0"}`}
        >
          {/* Seek bar */}
          <div
            className="w-full h-1 bg-white/20 rounded-full cursor-pointer mb-2.5 group/bar"
            onClick={handleSeek}
          >
            <div
              className="h-full rounded-full relative transition-all duration-100"
              style={{ width: `${progress}%`, background: accent }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow scale-0 group-hover/bar:scale-100 transition-transform" />
            </div>
          </div>

          {/* Controls row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="p-1.5 rounded-lg text-white hover:bg-white/10 transition-colors"
              >
                {isPlaying ? (
                  <Pause size={15} fill="white" />
                ) : isEnded ? (
                  <RotateCcw size={15} className="text-white" />
                ) : (
                  <Play size={15} fill="white" />
                )}
              </button>
              <button
                onClick={toggleMute}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
              <span className="text-[11px] font-medium text-white/70 tabular-nums select-none">
                {currentTime} / {totalTime}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:block text-[11px] text-white/50 truncate max-w-[160px] select-none">
                {label}
              </span>
              <button
                onClick={handleFullscreen}
                className="hidden md:flex p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Maximize2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// import { useState, useRef } from "react";
// import { Play, Pause, Volume2, Maximize2 } from "lucide-react";

// export default function VideoPlayer({ label, duration, moduleId, videoSrc }) {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const videoRef = useRef(null);

//   const gradients = [
//     "from-blue-900/40 via-surface-card to-surface-card",
//     "from-violet-900/40 via-surface-card to-surface-card",
//     "from-emerald-900/40 via-surface-card to-surface-card",
//     "from-orange-900/40 via-surface-card to-surface-card",
//     "from-cyan-900/40 via-surface-card to-surface-card",
//     "from-pink-900/40 via-surface-card to-surface-card",
//     "from-amber-900/40 via-surface-card to-surface-card",
//   ];
//   const gradient = gradients[(moduleId - 1) % gradients.length];

//   const togglePlay = () => {
//     if (!videoRef.current) return;
//     if (isPlaying) {
//       videoRef.current.pause();
//     } else {
//       videoRef.current.play();
//     }
//     setIsPlaying((p) => !p);
//   };

//   const handleTimeUpdate = () => {
//     if (!videoRef.current) return;
//     const { currentTime, duration } = videoRef.current;
//     setProgress((currentTime / duration) * 100);
//   };

//   const handleEnded = () => {
//     setIsPlaying(false);
//     videoRef.current?.exitFullscreen();
//   };

//   const handleFullscreen = (e) => {
//     e.stopPropagation();
//     videoRef.current?.requestFullscreen();
//   };

//   return (
//     <div className="card overflow-hidden mb-5">
//       <div
//         className={`relative h-52 sm:h-64 md:h-72 bg-gradient-to-br ${gradient} flex flex-col items-center justify-center cursor-pointer group`}
//         onClick={togglePlay}
//       >
//         {/* Actual video (hidden until playing, fills the container) */}
//         <video
//           ref={videoRef}
//           src={`../../../public/video/${videoSrc}`} // e.g. "/videos/module1.mp4"
//           className="absolute inset-0 w-full h-full object-cover"
//           onTimeUpdate={handleTimeUpdate}
//           onEnded={handleEnded}
//           controls={true}
//           // style={{ display: isPlaying ? "block" : "none" }}
//         />

//         {/* Play / Pause button */}
//         <div
//           className={`
//             relative z-10 w-16 h-16 rounded-full bg-brand flex items-center justify-center
//             shadow-lg shadow-brand/20 transition-all duration-200
//             group-hover:scale-110 group-hover:shadow-brand/30 group-active:scale-95 mt-[-15px]
//             ${isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"}
//           `}
//         >
//           {isPlaying ? (
//             <Pause size={22} className="text-surface" fill="#0D1117" />
//           ) : (
//             <Play size={22} className="text-surface" fill="#0D1117" />
//           )}
//         </div>
//         {/* Thumbnail overlay — shown when paused */}
//         {!isPlaying && (
//           <>
//             <div
//               className="absolute inset-0 opacity-5"
//               style={{
//                 backgroundImage:
//                   "linear-gradient(#E6EDF3 1px, transparent 1px), linear-gradient(90deg, #E6EDF3 1px, transparent 1px)",
//                 backgroundSize: "40px 40px",
//               }}
//             />
//             {/* <p className="relative z-10 mt-17 text-[13px] text-ink-muted">
//               {label}
//             </p> */}
//           </>
//         )}

//         {/* Progress bar */}
//         <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-surface-border">
//           <div
//             className="h-full bg-brand transition-all duration-100"
//             style={{ width: `${progress}%` }}
//           />
//         </div>

//         {/* Duration badge */}
//         {/* <div className="absolute top-3 right-3 bg-black backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md font-medium flex items-center gap-1.5">
//           <Volume2 size={11} />
//           {duration}
//         </div> */}

//         {/* Fullscreen */}
//         <button
//           className="absolute bottom-3 right-3 text-ink-muted hover:text-ink-primary transition-colors"
//           onClick={handleFullscreen}
//         >
//           <Maximize2 size={14} />
//         </button>
//       </div>
//     </div>
//   );
// }

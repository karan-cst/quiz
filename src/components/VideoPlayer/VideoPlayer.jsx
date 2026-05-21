import { useState, useRef } from "react";
import { Play, Pause, Volume2, Maximize2 } from "lucide-react";

export default function VideoPlayer({ label, duration, moduleId, videoSrc }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef(null);

  const gradients = [
    "from-blue-900/40 via-surface-card to-surface-card",
    "from-violet-900/40 via-surface-card to-surface-card",
    "from-emerald-900/40 via-surface-card to-surface-card",
    "from-orange-900/40 via-surface-card to-surface-card",
    "from-cyan-900/40 via-surface-card to-surface-card",
    "from-pink-900/40 via-surface-card to-surface-card",
    "from-amber-900/40 via-surface-card to-surface-card",
  ];
  const gradient = gradients[(moduleId - 1) % gradients.length];

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying((p) => !p);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const { currentTime, duration } = videoRef.current;
    setProgress((currentTime / duration) * 100);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    videoRef.current?.exitFullscreen();
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    videoRef.current?.requestFullscreen();
  };

  return (
    <div className="card overflow-hidden mb-5">
      <div
        className={`relative h-52 sm:h-64 md:h-72 bg-gradient-to-br ${gradient} flex flex-col items-center justify-center cursor-pointer group`}
        onClick={togglePlay}
      >
        {/* Actual video (hidden until playing, fills the container) */}
        <video
          ref={videoRef}
          src={videoSrc} // e.g. "/videos/module1.mp4"
          className="absolute inset-0 w-full h-full object-cover"
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          controls={true}
          // style={{ display: isPlaying ? "block" : "none" }}
        />

        {/* Play / Pause button */}
        <div
          className={`
            relative z-10 w-16 h-16 rounded-full bg-brand flex items-center justify-center
            shadow-lg shadow-brand/20 transition-all duration-200
            group-hover:scale-110 group-hover:shadow-brand/30 group-active:scale-95
            ${isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"}
          `}
        >
          {isPlaying ? (
            <Pause size={22} className="text-surface" fill="#0D1117" />
          ) : (
            <Play size={22} className="text-surface" fill="#0D1117" />
          )}
        </div>
        {/* Thumbnail overlay — shown when paused */}
        {!isPlaying && (
          <>
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage:
                  "linear-gradient(#E6EDF3 1px, transparent 1px), linear-gradient(90deg, #E6EDF3 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <p className="relative z-10 mt-17 text-[13px] text-ink-muted">
              {label}
            </p>
          </>
        )}

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-surface-border">
          <div
            className="h-full bg-brand transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Duration badge */}
        <div className="absolute top-3 right-3 bg-black backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md font-medium flex items-center gap-1.5">
          <Volume2 size={11} />
          {duration}
        </div>

        {/* Fullscreen */}
        <button
          className="absolute bottom-3 right-3 text-ink-muted hover:text-ink-primary transition-colors"
          onClick={handleFullscreen}
        >
          <Maximize2 size={14} />
        </button>
      </div>
    </div>
  );
}
// import { useRef, useState } from "react";
// import { Play, Volume2, Maximize2 } from "lucide-react";

// export default function VideoPlayer({ label, duration, moduleId, videoSrc }) {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const videoRef = useRef(null);

//   // Generate a unique gradient per module using moduleId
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

//   const handleEnded = () => setIsPlaying(false);

//   const handleFullscreen = (e) => {
//     e.stopPropagation();
//     videoRef.current?.requestFullscreen();
//   };

//   return (
//     <div className="card overflow-hidden mb-5">
//       {/* Video area */}
//       <div
//         className={`relative h-52 sm:h-64 md:h-72 bg-gradient-to-br ${gradient} flex flex-col items-center justify-center cursor-pointer group`}
//         // onClick={() => setIsPlaying((p) => !p)}
//         onClick={togglePlay}
//       >
//         <video
//           ref={videoRef}
//           src={videoSrc} // e.g. "/videos/module1.mp4"
//           className="absolute inset-0 w-full h-full object-cover"
//           onTimeUpdate={handleTimeUpdate}
//           onEnded={handleEnded}
//           style={{ display: isPlaying ? "block" : "none" }}
//         />

//         {/* Grid overlay */}
//         <div
//           className="absolute inset-0 opacity-5"
//           style={{
//             backgroundImage:
//               "linear-gradient(#E6EDF3 1px, transparent 1px), linear-gradient(90deg, #E6EDF3 1px, transparent 1px)",
//             backgroundSize: "40px 40px",
//           }}
//         />

//         {/* Play button */}
//         <div
//           className={`
//             relative z-10 w-16 h-16 rounded-full bg-brand flex items-center justify-center
//             shadow-lg shadow-brand/20 transition-all duration-200
//             group-hover:scale-110 group-hover:shadow-brand/30 group-active:scale-95
//           `}
//         >
//           <Play size={22} className="text-surface ml-1" fill="#0D1117" />
//         </div>

//         {/* Label */}
//         <p className="relative z-10 mt-4 text-[13px] text-ink-muted">{label}</p>

//         {/* Fake progress bar */}
//         <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-surface-border">
//           <div className="h-full bg-brand w-0 group-hover:w-8 transition-all duration-300" />
//         </div>

//         {/* Duration badge */}
//         <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-ink-secondary text-xs px-2 py-1 rounded-md font-medium flex items-center gap-1.5">
//           <Volume2 size={11} />
//           {duration}
//         </div>

//         {/* Fullscreen hint */}
//         <button className="absolute bottom-3 right-3 text-ink-muted hover:text-ink-primary transition-colors">
//           <Maximize2 size={14} />
//         </button>
//       </div>
//     </div>
//   );
// }

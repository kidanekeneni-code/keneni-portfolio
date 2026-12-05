import React, { useEffect, useRef, useState } from 'react';

interface AnimatedLogoProps {
  className?: string;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  className = 'w-11 h-11 rounded-xl',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Poster / fallback image remains visible if autoplay is blocked
      });
    }
  }, []);

  return (
    <span
      className={`relative block overflow-hidden bg-black border border-[#C0EBFF]/20 shrink-0 ${className}`}
    >
      <img
        src="/logo-k-swoosh.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {!videoFailed && (
        <video
          ref={videoRef}
          src="/logo-animated.mp4"
          poster="/logo-k-swoosh.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
          className="relative z-10 w-full h-full object-cover object-center block pointer-events-none"
        />
      )}
    </span>
  );
};

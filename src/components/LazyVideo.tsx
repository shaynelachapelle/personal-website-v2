"use client";

import { useEffect, useRef } from "react";

type LazyVideoProps = {
  src: string;
  poster?: string;
  className?: string;
};

/**
 * Muted looping demo video that downloads nothing until it scrolls near the
 * viewport, plays only while visible, and stays on its poster frame for
 * visitors who prefer reduced motion.
 */
export default function LazyVideo({ src, poster, className }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay can be refused (e.g. data saver); the poster stays visible.
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="none"
      aria-hidden="true"
      className={className}
    />
  );
}

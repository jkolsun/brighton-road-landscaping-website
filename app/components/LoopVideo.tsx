'use client';

import { useEffect, useRef, useState } from 'react';

/* A silent, looping job-site clip. It only downloads once it is near the
   screen, only plays while it is on screen, and shows its poster frame
   instead of playing when the visitor has asked for reduced motion. */
export default function LoopVideo({
  src,
  poster,
  label,
  className = '',
  eager = false,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(eager);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          if (e.intersectionRatio > 0.2) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '300px 0px', threshold: [0, 0.2, 0.6] }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (load && v && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) v.play().catch(() => {});
    }
  }, [load]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
      aria-label={label}
      src={load ? src : undefined}
    />
  );
}

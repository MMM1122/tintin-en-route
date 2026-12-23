"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Holds one illustrated place. On wide screens it fills the window; on tall screens it becomes a
 * panorama to look along. All looping motion stops when the picture is not being looked at.
 */
export function SceneFrame({ label, children, overlay, focus = 0.5, className = "", viewBox = "0 0 1600 900" }: {
  label: string; children: ReactNode; overlay?: ReactNode; focus?: number; className?: string; viewBox?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const pan = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let seen = true;
    const update = () => el.classList.toggle("scene-idle", !seen || document.hidden);
    const watcher = new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    watcher.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      watcher.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    const el = pan.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth * focus - el.clientWidth / 2;
  }, [focus]);

  return (
    <div ref={frame} className={`scene-frame grain ${className}`}>
      <div ref={pan} className="scene-pan" tabIndex={-1}>
        <svg className="scene-svg" viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={label}>
          {children}
        </svg>
      </div>
      {overlay}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Holds one illustrated place. On wide screens it fills the window; on tall screens it becomes a
 * panorama to look along. All looping motion stops when the picture is not being looked at.
 */
export function SceneFrame({ label, children, overlay, focus = 0.5, className = "", viewBox = "0 0 1600 900" }: {
  label: string; children: ReactNode; overlay?: ReactNode; focus?: number; className?: string; viewBox?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const pan = useRef<HTMLDivElement>(null);
  const [slides, setSlides] = useState(false);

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

  // A picture that slides must also slide for the keyboard: focus it and use the arrow keys.
  useEffect(() => {
    const el = pan.current;
    if (!el) return;
    const watcher = new ResizeObserver(() => setSlides(el.scrollWidth > el.clientWidth));
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={frame} className={`scene-frame grain ${className}`}>
      <div ref={pan} className="scene-pan" {...(slides ? { tabIndex: 0, role: "group", "aria-label": "The picture. Slide it with the arrow keys" } : {})}>
        <svg className="scene-svg" viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={label}>
          {children}
        </svg>
      </div>
      {overlay}
    </div>
  );
}

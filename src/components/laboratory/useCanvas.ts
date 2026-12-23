"use client";

import { useCallback, useEffect, useRef } from "react";

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => void;

/**
 * A canvas that redraws itself only while it is running, on screen and in a visible tab.
 * When paused it draws once for every change and then stays still.
 */
export function useCanvas(draw: Draw, running: boolean) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(draw);

  const paint = useCallback((dt: number) => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    latest.current(ctx, w, h, dt);
  }, []);

  useEffect(() => {
    latest.current = draw;
    if (!running) paint(0);
  });

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let frame = 0;
    let last = 0;
    let seen = true;
    const tick = (now: number) => {
      // After a pause the clock carries on from where it stopped.
      paint(last ? Math.min(0.05, (now - last) / 1000) : 0);
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (running && seen && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const watcher = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); });
    const sizes = new ResizeObserver(() => paint(0));
    watcher.observe(el);
    sizes.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      sizes.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [running, paint]);

  return canvas;
}

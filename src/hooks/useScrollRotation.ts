import { useEffect, type RefObject } from "react";
import type { MotionValue } from "motion/react";
import { preloadFrames, type FramePreloader, type FrameSet } from "@/lib/preloadFrames";

interface Options {
  /** Box around canvas and poster; its way through the viewport drives the rotation. */
  stageRef: RefObject<HTMLElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  /** Shown until the first frame is drawn (the frames are transparent, so both must never overlap). */
  posterRef: RefObject<HTMLElement | null>;
  desktop: FrameSet;
  mobile: FrameSet;
  mobileQuery: string;
  /** Receives the smoothed rotation progress (0..1), e.g. to keep hotspots attached to the object. */
  progress: MotionValue<number>;
}

const MAX_DPR = 2;
const SMOOTHING_MS = 110;
/** Share of the way through the viewport in which the rotation plays. */
const RANGE: [number, number] = [0.18, 0.82];

/**
 * Rotates a transparent image sequence while its stage passes through the viewport. The page scrolls normally.
 * Frames load once the stage is within one viewport of being visible. With prefers-reduced-motion the poster stays.
 */
export function useScrollRotation({
  stageRef,
  canvasRef,
  posterRef,
  desktop,
  mobile,
  mobileQuery,
  progress,
}: Options) {
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const poster = posterRef.current;
    const ctx = canvas?.getContext("2d");
    if (!stage || !canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const set = window.matchMedia(mobileQuery).matches ? mobile : desktop;
    let loader: FramePreloader | null = null;
    let current: number | null = null;
    let drawn: HTMLImageElement | null = null;
    let raf = 0;
    let lastTime = 0;

    const draw = (image: HTMLImageElement) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      drawn = image;
      if (poster) poster.style.visibility = "hidden";
    };

    const target = () => {
      const { top, height } = stage.getBoundingClientRect();
      const way = (window.innerHeight - top) / (window.innerHeight + height);
      return Math.min(1, Math.max(0, (way - RANGE[0]) / (RANGE[1] - RANGE[0])));
    };

    const tick = (time: number) => {
      raf = 0;
      if (!loader) return;
      const goal = target();
      const elapsed = lastTime ? time - lastTime : 16;
      current = current === null ? goal : current + (goal - current) * (1 - Math.exp(-elapsed / SMOOTHING_MS));
      const settled = Math.abs(goal - current) < 0.001;
      if (settled) current = goal;

      const image = loader.nearest(Math.round(current * (set.count - 1)));
      if (image) {
        if (image !== drawn) draw(image);
        progress.set(current);
      }
      lastTime = settled ? 0 : time;
      if (!settled) raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!raf && loader) raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const width = Math.round(canvas.clientWidth * dpr);
      const height = Math.round(canvas.clientHeight * dpr);
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      if (drawn) draw(drawn);
      schedule();
    };

    resize();
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        nearObserver.disconnect();
        loader = preloadFrames(set, schedule);
      },
      { rootMargin: "100% 0px" },
    );
    nearObserver.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      loader?.cancel();
      cancelAnimationFrame(raf);
      sizeObserver.disconnect();
      nearObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      if (poster) poster.style.visibility = "";
    };
  }, [stageRef, canvasRef, posterRef, desktop, mobile, mobileQuery, progress]);
}

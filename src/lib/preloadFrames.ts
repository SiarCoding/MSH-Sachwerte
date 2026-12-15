export interface FrameSet {
  /** Public folder containing frame-0001.webp, frame-0002.webp, ... */
  path: string;
  count: number;
}

export interface FramePreloader {
  /** Loaded frame closest to `index`, or null while nothing is loaded yet. */
  nearest: (index: number) => HTMLImageElement | null;
  cancel: () => void;
}

const CONCURRENCY = 8;
const STRIDES = [16, 8, 4, 2, 1];

export function frameUrl(set: FrameSet, index: number) {
  return `${set.path}/frame-${String(index + 1).padStart(4, "0")}.webp`;
}

/** First frame first, then coarse to fine, so the whole scroll range is usable early. */
function loadOrder(count: number) {
  const order = new Set<number>([0, count - 1]);
  for (const stride of STRIDES) {
    for (let i = 0; i < count; i += stride) order.add(i);
  }
  return [...order];
}

export function preloadFrames(set: FrameSet, onLoad: () => void): FramePreloader {
  const frames: (HTMLImageElement | null)[] = new Array(set.count).fill(null);
  const queue = loadOrder(set.count);
  let cancelled = false;

  const next = () => {
    const index = queue.shift();
    if (cancelled || index === undefined) return;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      frames[index] = image;
      onLoad();
      next();
    };
    image.onerror = next;
    image.src = frameUrl(set, index);
  };
  for (let i = 0; i < CONCURRENCY; i++) next();

  return {
    nearest: (index) => {
      for (let d = 0; d < set.count; d++) {
        const hit = frames[index - d] ?? frames[index + d];
        if (hit) return hit;
      }
      return null;
    },
    cancel: () => {
      cancelled = true;
    },
  };
}

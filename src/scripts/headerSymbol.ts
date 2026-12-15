/**
 * Header OBRA symbol: staggered dots → overlapping circles grow → PNG reveals.
 * No synthetic connector lines — those never matched the organic blob topology.
 * obra-logo-white.png — centres / radii in BLOBS are editable if alignment shifts.
 */
import gsap from "gsap";

const LOGO_SRC = "/images/obra-logo-white.png";

/** Logical canvas size (CSS px); matches .header-symbol-canvas */
const CSS_W = 77;
const CSS_H = 32;

interface BlobConfig {
  cx: number;
  cy: number;
  dotR: number;
  fullR: number;
  r: number;
}

/**
 * Ring layout approximating obra-logo-white.png (1723×713), normalized to CSS box.
 * fullR large enough that union of four circles covers the mark before final paint.
 */
const BLOBS: BlobConfig[] = [
  { cx: 38.5, cy: 7.5, dotR: 2, fullR: 27, r: 0 },
  { cx: 15.5, cy: 18.5, dotR: 2, fullR: 27, r: 0 },
  { cx: 61.5, cy: 18.5, dotR: 2, fullR: 27, r: 0 },
  { cx: 38.5, cy: 24.5, dotR: 2, fullR: 27, r: 0 },
];

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function loadLogo(): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${LOGO_SRC}`));
    img.src = LOGO_SRC;
  });
}

/** Physical pixels + transform so we draw in CSS pixel space. */
function setupCanvas(canvas: HTMLCanvasElement): number {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(CSS_W * dpr);
  canvas.height = Math.round(CSS_H * dpr);
  return dpr;
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  dpr: number,
  blobs: BlobConfig[],
  logo: HTMLImageElement,
): void {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.beginPath();
  let hasClip = false;
  for (const b of blobs) {
    if (b.r > 0.05) {
      ctx.moveTo(b.cx + b.r, b.cy);
      ctx.arc(b.cx, b.cy, b.r, 0, Math.PI * 2);
      hasClip = true;
    }
  }
  if (hasClip && logo.complete && logo.naturalWidth > 0) {
    ctx.save();
    ctx.clip();
    ctx.drawImage(logo, 0, 0, CSS_W, CSS_H);
    ctx.restore();
  }
}

function drawFullLogo(ctx: CanvasRenderingContext2D, dpr: number, logo: HTMLImageElement): void {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.drawImage(logo, 0, 0, CSS_W, CSS_H);
}

export async function runSymbolAnimation(canvas: HTMLCanvasElement): Promise<void> {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const logo = await loadLogo();
  const dpr = setupCanvas(canvas);

  if (prefersReducedMotion()) {
    drawFullLogo(ctx, dpr, logo);
    return;
  }

  const blobs = BLOBS.map((b) => ({ ...b }));

  const paint = (): void => {
    drawFrame(ctx, dpr, blobs, logo);
  };

  paint();

  const dotStagger = 0.1;
  const dotDur = 0.16;
  /** Index of last blob — dot phase ends when last tween completes */
  const lastI = blobs.length - 1;
  const dotPhaseEnd = lastI * dotStagger + dotDur;

  const pauseBeforeGrow = 0.06;
  const growStagger = 0.11;
  const growDur = 0.48;

  const tl = gsap.timeline({
    onUpdate: paint,
    onComplete: () => {
      drawFullLogo(ctx, dpr, logo);
    },
  });

  // Phase A — dots pop in (only real geometry: tiny clips into PNG)
  blobs.forEach((b, i) => {
    tl.to(b, { r: b.dotR, duration: dotDur, ease: "power3.out" }, i * dotStagger);
  });

  // Phase B — circles swell so overlaps reveal bridges/necks from the actual artwork
  blobs.forEach((b, i) => {
    tl.to(
      b,
      { r: b.fullR, duration: growDur, ease: "power3.inOut" },
      dotPhaseEnd + pauseBeforeGrow + i * growStagger,
    );
  });
}

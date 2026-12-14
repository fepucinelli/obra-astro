/**
 * Hero blob SVGs: subtle parallax following the pointer (hero-local coords, lerped).
 * Only runs with fine pointer + no reduced motion. Homepage only (import from index).
 */
const LERP = 0.14;
const CLAMP = 1;

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return true;
  }
}

function isFinePointer(): boolean {
  try {
    return window.matchMedia("(pointer: fine)").matches;
  } catch {
    return true;
  }
}

export function initHeroGeoCursor(): void {
  if (typeof window === "undefined") return;
  if (prefersReducedMotion() || !isFinePointer()) return;

  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return;

  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let raf = 0;

  const apply = (): void => {
    curX += (targetX - curX) * LERP;
    curY += (targetY - curY) * LERP;
    hero.style.setProperty("--hero-tx", curX.toFixed(4));
    hero.style.setProperty("--hero-ty", curY.toFixed(4));

    const still = Math.abs(targetX - curX) < 0.002 && Math.abs(targetY - curY) < 0.002;
    if (!still) {
      raf = requestAnimationFrame(apply);
    } else {
      raf = 0;
    }
  };

  const queue = (): void => {
    if (raf === 0) raf = requestAnimationFrame(apply);
  };

  const onMove = (e: PointerEvent): void => {
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.5;
    const nx = cx > 0 ? (e.clientX - cx) / cx : 0;
    const ny = cy > 0 ? (e.clientY - cy) / cy : 0;
    targetX = Math.max(-CLAMP, Math.min(CLAMP, nx));
    targetY = Math.max(-CLAMP, Math.min(CLAMP, ny));
    queue();
  };

  window.addEventListener("pointermove", onMove, { passive: true });
}

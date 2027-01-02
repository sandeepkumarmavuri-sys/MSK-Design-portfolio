import { useEffect, useRef } from 'react';

const GRID_SPACING = 96;
const DASH_LENGTH = 26;
const STROKE_WIDTH = 3.2;
const INFLUENCE_RADIUS = 190;
const ROTATION_EASING = 0.12;
const VEHICLE_SPEED = 78;

function shortestAngleDiff(from: number, to: number): number {
  let diff = (to - from + Math.PI) % (Math.PI * 2);
  if (diff < 0) diff += Math.PI * 2;
  return diff - Math.PI;
}

/**
 * Hero canvas: spacious static monochrome background grid (no interaction, no color)
 * with longer orange vectors gliding vertically & horizontally like collision-free
 * road vehicles. Nearby vectors smoothly rotate toward the cursor using damped lerp.
 */
export function DottedGradientBlob({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let isDark = document.documentElement.classList.contains('dark');
    let isVisible = true;
    let isPageVisible = !document.hidden;
    const vehicleAngles = new Map<string, number>();

    const resize = () => {
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      vehicleAngles.clear();
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    if (parent) resizeObserver.observe(parent);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    let pointerActive = false;
    let pointerX = -9999;
    let pointerY = -9999;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive =
        pointerX >= -INFLUENCE_RADIUS &&
        pointerX <= width + INFLUENCE_RADIUS &&
        pointerY >= -INFLUENCE_RADIUS &&
        pointerY <= height + INFLUENCE_RADIUS;
    };
    const onPointerLeave = () => {
      pointerActive = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    let raf = 0;
    const startTime = performance.now();
    const halfLen = DASH_LENGTH * 0.5;
    const period = GRID_SPACING * 5;

    const draw = (now: number) => {
      if (!isVisible || !isPageVisible || window.scrollY > window.innerHeight * 1.15) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(draw);
      const t = reduceMotion ? 0 : (now - startTime) * 0.001;

      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;

      ctx.clearRect(0, 0, width, height);

      // 1. Ultra-clean static monochrome background grid (subtle, no color, no interaction)
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.045)' : 'rgba(17, 17, 16, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * GRID_SPACING + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * GRID_SPACING + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Orange moving vectors gliding vertically & horizontally without colliding
      const basePos = (t * VEHICLE_SPEED) % period;
      ctx.lineWidth = STROKE_WIDTH;
      ctx.lineCap = 'round';

      const drawVector = (key: string, x: number, y: number, baseAngle: number) => {
        let targetAngle = baseAngle;
        let alpha = isDark ? 0.32 : 0.26;

        if (pointerActive) {
          const dx = pointerX - x;
          const dy = pointerY - y;
          const dist = Math.hypot(dx, dy);

          if (dist < INFLUENCE_RADIUS) {
            const falloff = 1 - dist / INFLUENCE_RADIUS;
            const eased = falloff * falloff * (3 - 2 * falloff);
            const cursorAngle = Math.atan2(dy, dx);
            targetAngle = baseAngle + shortestAngleDiff(baseAngle, cursorAngle) * eased;
            alpha = alpha + eased * 0.5;
          }
        }

        const current = vehicleAngles.get(key) ?? baseAngle;
        const next = current + shortestAngleDiff(current, targetAngle) * ROTATION_EASING;
        vehicleAngles.set(key, next);

        const cos = Math.cos(next);
        const sin = Math.sin(next);
        const dxHalf = cos * halfLen;
        const dyHalf = sin * halfLen;

        ctx.strokeStyle = `rgba(255, 92, 0, ${Math.min(0.96, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x - dxHalf, y - dyHalf);
        ctx.lineTo(x + dxHalf, y + dyHalf);
        ctx.stroke();
      };

      // Horizontal lanes (sparse: every 3rd lane, alternating right / left)
      const hCount = Math.ceil((width + period * 2) / period);
      for (let r = 1; r < rows; r += 3) {
        const y = r * GRID_SPACING;
        const dir = (Math.floor(r / 3) % 2 === 0) ? 1 : -1;
        const baseAngle = dir === 1 ? 0 : Math.PI;
        for (let i = -1; i < hCount; i++) {
          const offset = dir === 1 ? basePos : period - basePos;
          const x = i * period + offset;
          drawVector(`h-${r}-${i}`, x, y, baseAngle);
        }
      }

      // Vertical lanes (sparse: every 3rd lane, phase-shifted so zero collisions)
      const vCount = Math.ceil((height + period * 2) / period);
      const vPhase = (basePos + GRID_SPACING * 2.5) % period;
      for (let c = 1; c < cols; c += 3) {
        const x = c * GRID_SPACING;
        const dir = (Math.floor(c / 3) % 2 === 0) ? 1 : -1;
        const baseAngle = dir === 1 ? Math.PI / 2 : -Math.PI / 2;
        for (let i = -1; i < vCount; i++) {
          const offset = dir === 1 ? vPhase : period - vPhase;
          const y = i * period + offset;
          drawVector(`v-${c}-${i}`, x, y, baseAngle);
        }
      }
    };

    const startLoop = () => {
      if (!raf && isVisible && isPageVisible && window.scrollY <= window.innerHeight * 1.15) {
        raf = requestAnimationFrame(draw);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) startLoop();
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('scroll', startLoop, { passive: true });

    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', startLoop);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

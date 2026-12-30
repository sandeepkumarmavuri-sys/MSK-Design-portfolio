import { useEffect, useRef, useState } from 'react';

function parseRgb(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
}

function getCursorColorForPoint(x: number, y: number): string {
  const els = document.elementsFromPoint(x, y);
  for (const el of els) {
    if (el instanceof HTMLElement && el.dataset.cursorIgnore === 'true') continue;
    const style = window.getComputedStyle(el);
    const rgb = parseRgb(style.backgroundColor);
    if (!rgb || rgb[3] < 0.35) continue;
    const [r, g, b] = rgb;
    // Orange background (#FF5C00) -> crisp black cursor for maximum visibility
    if (r > 200 && g < 145 && b < 80) {
      return '#141413';
    }
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    // Dark / black background -> crisp white cursor
    if (luminance < 0.42) {
      return '#FFFFFF';
    }
    // White / light background -> crisp orange cursor
    return '#FF5C00';
  }
  return document.documentElement.classList.contains('dark') ? '#FFFFFF' : '#FF5C00';
}

/**
 * Compact, bold custom circle cursor with zero glow.
 * Orange on light backgrounds, white on dark backgrounds, black on orange backgrounds.
 */
export function GlowingCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let activeColor = '#FF5C00';
    let raf = 0;

    const applyColor = (color: string) => {
      if (ringRef.current) {
        ringRef.current.style.borderColor = color;
      }
      if (dotRef.current) {
        dotRef.current.style.backgroundColor = color;
      }
    };

    const updateTransforms = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;

      const scale = isPressed ? 0.78 : isHovering ? 1.45 : 1;

      if (ringRef.current) {
        ringRef.current.style.opacity = isVisible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.7 : isHovering ? 0.65 : 1})`;
      }

      raf = requestAnimationFrame(updateTransforms);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        ringX = targetX;
        ringY = targetY;
        isVisible = true;
      }
      const nextColor = getCursorColorForPoint(targetX, targetY);
      if (nextColor !== activeColor) {
        activeColor = nextColor;
        applyColor(activeColor);
      }
    };

    const onScroll = () => {
      if (!isVisible) return;
      const nextColor = getCursorColorForPoint(targetX, targetY);
      if (nextColor !== activeColor) {
        activeColor = nextColor;
        applyColor(activeColor);
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      isHovering = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea, label')
      );
    };

    const onDown = () => {
      isPressed = true;
    };
    const onUp = () => {
      isPressed = false;
    };
    const onLeave = () => {
      isVisible = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    applyColor(activeColor);
    raf = requestAnimationFrame(updateTransforms);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        data-cursor-ignore="true"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-6 w-6 rounded-full border-[2.5px] border-[#FF5C00] bg-transparent opacity-0 transition-[opacity,border-color] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        data-cursor-ignore="true"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#FF5C00] opacity-0 transition-[opacity,background-color] duration-150 will-change-transform"
      />
    </>
  );
}

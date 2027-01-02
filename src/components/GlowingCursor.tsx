import { useEffect, useRef, useState } from 'react';

const CURSOR_COLORS: Record<string, string> = {
  orange: '#141413',
  dark: '#FFFFFF',
  light: '#FF5C00',
};

function getThemeColor(el: Element | null): string {
  const themed = el?.closest('[data-cursor-theme]') as HTMLElement | null;
  const theme = themed?.dataset.cursorTheme;
  if (theme && CURSOR_COLORS[theme]) return CURSOR_COLORS[theme];
  return document.documentElement.classList.contains('dark') ? '#FFFFFF' : '#FF5C00';
}

/**
 * Lightweight custom circle cursor (zero forced layout flushes, zero glow).
 * Uses `data-cursor-theme="orange|dark|light"` markers instead of elementsFromPoint/getComputedStyle.
 */
export function GlowingCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let activeColor = '';
    let raf = 0;

    const setColor = (el: Element | null) => {
      const next = getThemeColor(el);
      if (next === activeColor) return;
      activeColor = next;
      if (ringRef.current) ringRef.current.style.borderColor = next;
      if (dotRef.current) dotRef.current.style.backgroundColor = next;
    };

    const scheduleFrame = () => {
      if (!raf && !document.hidden) raf = requestAnimationFrame(update);
    };

    const update = () => {
      raf = 0;
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      ringX += dx * 0.22;
      ringY += dy * 0.22;

      const opacity = isVisible ? '1' : '0';
      if (ringRef.current) {
        ringRef.current.style.opacity = opacity;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.78 : isHovering ? 1.4 : 1})`;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = opacity;
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.7 : isHovering ? 0.65 : 1})`;
      }

      if (isVisible && (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2)) scheduleFrame();
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        ringX = targetX;
        ringY = targetY;
        isVisible = true;
      }
      setColor(e.target as Element | null);
      scheduleFrame();
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      isHovering = Boolean(target?.closest('a, button, [role="button"], input, select, textarea, label'));
      setColor(target);
      scheduleFrame();
    };

    const onDown = () => {
      isPressed = true;
      scheduleFrame();
    };
    const onUp = () => {
      isPressed = false;
      scheduleFrame();
    };
    const onLeave = () => {
      isVisible = false;
      scheduleFrame();
    };
    const onThemeChange = () => setColor(null);

    const themeObserver = new MutationObserver(onThemeChange);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    setColor(null);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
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
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-6 w-6 rounded-full border-[2.5px] border-[#FF5C00] opacity-0 transition-[opacity,border-color] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#FF5C00] opacity-0 transition-[opacity,background-color] duration-150 will-change-transform"
      />
    </>
  );
}

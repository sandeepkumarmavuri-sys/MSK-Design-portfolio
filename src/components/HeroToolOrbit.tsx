import { useEffect, useRef } from 'react';

interface OrbitTool {
  name: string;
  src: string;
  imgClass?: string;
}

const ORBIT_TOOLS: OrbitTool[] = [
  { name: 'Figma', src: '/images/logos/figma.svg' },
  { name: 'Claude AI', src: '/images/logos/claude.svg' },
  { name: 'Gemini AI', src: '/images/logos/gemini.svg' },
  { name: 'Antigravity', src: '/images/logos/antigravity.svg' },
  { name: 'ChatGPT', src: '/images/logos/chatgpt.svg' },
  { name: 'Framer', src: '/images/logos/framer.svg' },
  { name: 'Mobbin', src: '/images/logos/mobbin.svg', imgClass: 'rounded-lg' },
];

const TILT_RAD = (28 * Math.PI) / 180;
const COS_TILT = Math.cos(TILT_RAD);
const SIN_TILT = Math.sin(TILT_RAD);
const ORBIT_SPEED = 0.48;

/**
 * Lightweight 3D diagonal orbit of tool logos passing behind the head and over the laptop.
 * Uses pure GPU transform/opacity (no blur filters, no backdrop-blur) and pauses once scrolled past.
 */
export function HeroToolOrbit({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = mql.matches;
    let cx = 280;
    let cy = 160;
    let rx = 200;
    let ry = 76;
    let raf = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const isHeroOnScreen = () => !document.hidden && window.scrollY < window.innerHeight * 1.15;

    const measure = () => {
      const sRect = stage.getBoundingClientRect();
      const img = charRef.current?.querySelector('img');
      const r = img?.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) {
        cx = r.left - sRect.left + r.width * 0.52;
        cy = r.top - sRect.top + r.height * 0.36;
        rx = Math.max(96, Math.min(r.width * 0.42, 315));
        ry = Math.max(36, Math.min(r.height * 0.17, 112));
      } else {
        cx = (sRect.width || 560) * 0.52;
        cy = (sRect.height || 440) * 0.34;
      }
    };

    const layout = (tSec: number) => {
      const count = ORBIT_TOOLS.length;
      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const theta = (i / count) * Math.PI * 2 + tSec * ORBIT_SPEED;
        const ex = Math.cos(theta) * rx;
        const ey = Math.sin(theta) * ry;
        const z = Math.sin(theta);
        const depth = (z + 1) * 0.5;
        const x = cx + ex * COS_TILT - ey * SIN_TILT;
        const y = cy + ex * SIN_TILT + ey * COS_TILT;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) perspective(700px) rotateY(${(Math.cos(theta) * 22).toFixed(1)}deg) scale(${(0.66 + depth * 0.44).toFixed(3)})`;
        el.style.opacity = (0.45 + depth * 0.55).toFixed(2);
        el.style.zIndex = String(z >= 0 ? 20 + Math.round(depth * 10) : 1 + Math.round(depth * 8));
      }
    };

    const tick = (now: number) => {
      if (!isHeroOnScreen()) {
        raf = 0;
        return;
      }
      elapsed += Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      layout(elapsed);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduceMotion) {
        layout(0);
        return;
      }
      if (!raf && isHeroOnScreen()) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    measure();
    layout(0);
    start();

    const ro = new ResizeObserver(() => {
      measure();
      layout(elapsed);
    });
    ro.observe(stage);

    const onMotion = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        cancelAnimationFrame(raf);
        raf = 0;
        layout(0);
      } else {
        start();
      }
    };

    window.addEventListener('scroll', start, { passive: true });
    document.addEventListener('visibilitychange', start);
    mql.addEventListener('change', onMotion);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', start);
      document.removeEventListener('visibilitychange', start);
      mql.removeEventListener('change', onMotion);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`relative isolate ${className}`}
    >
      <div ref={charRef} className="relative z-10 flex w-full items-end justify-center lg:justify-end">
        {children}
      </div>

      <div role="list" aria-label="Design and AI tools" className="contents">
        {ORBIT_TOOLS.map((tool, i) => (
          <div
            key={tool.name}
            ref={(el) => { itemRefs.current[i] = el; }}
            role="listitem"
            tabIndex={0}
            title={tool.name}
            className="group pointer-events-auto absolute top-0 left-0 flex h-9 w-9 items-center justify-center rounded-xl border border-[#111110]/10 bg-white/95 p-1.5 shadow-[0_8px_20px_rgba(17,17,16,0.14)] outline-none transition-[border-color] duration-200 hover:border-[#FF5C00] focus-visible:border-[#FF5C00] focus-visible:ring-2 focus-visible:ring-[#FF5C00]/50 will-change-transform sm:h-11 sm:w-11 sm:rounded-2xl sm:p-2 md:h-12 md:w-12 lg:h-14 lg:w-14 lg:p-2.5"
          >
            <img
              src={tool.src}
              alt={tool.name}
              width={56}
              height={56}
              loading="eager"
              decoding="async"
              className={`h-full w-full object-contain select-none ${tool.imgClass ?? ''}`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-[#141413] px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-white dark:text-[#141413]"
            >
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

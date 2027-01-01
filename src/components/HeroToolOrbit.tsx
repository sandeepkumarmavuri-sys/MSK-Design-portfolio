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

// Diagonal ellipse tilted from top-left (above the head) down to bottom-right (over the laptop)
const TILT_DEG = 28;
const TILT_RAD = (TILT_DEG * Math.PI) / 180;
const COS_TILT = Math.cos(TILT_RAD);
const SIN_TILT = Math.sin(TILT_RAD);
const ORBIT_SPEED = 0.48; // radians per second (~13s full revolution)

interface HeroToolOrbitProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 3D diagonal orbit of AI & design tool logos rotating smoothly around the hero character:
 * passes behind the character's head/shoulders on the back arc and over the laptop in front.
 * Uses direct DOM transforms inside rAF for zero React re-renders and pauses when hidden/offscreen.
 */
export function HeroToolOrbit({ children, className = '' }: HeroToolOrbitProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const characterWrapRef = useRef<HTMLDivElement>(null);
  const ellipseRef = useRef<SVGEllipseElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = mql.matches;
    let width = stage.clientWidth || 560;
    let height = stage.clientHeight || 480;
    let cx = width * 0.54;
    let cy = height * 0.30;
    let rx = Math.max(115, Math.min(width * 0.44, 305));
    let ry = Math.max(40, Math.min(height * 0.18, 108));
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let raf = 0;
    let elapsedSec = 0;
    let lastTime = performance.now();
    const lastBlur = new Array<string>(ORBIT_TOOLS.length).fill('');

    const measure = () => {
      const stageRect = stage.getBoundingClientRect();
      width = stageRect.width || 560;
      height = stageRect.height || 480;

      // Anchor orbit directly to the rendered 3D character image bounds so it sticks on every breakpoint
      const img = characterWrapRef.current?.querySelector('img');
      if (img) {
        const imgRect = img.getBoundingClientRect();
        if (imgRect.width > 0 && imgRect.height > 0) {
          const relLeft = imgRect.left - stageRect.left;
          const relTop = imgRect.top - stageRect.top;
          cx = relLeft + imgRect.width * 0.52;
          cy = relTop + imgRect.height * 0.36;
          rx = Math.max(96, Math.min(imgRect.width * 0.42, 315));
          ry = Math.max(36, Math.min(imgRect.height * 0.17, 112));
        }
      } else {
        cx = width * 0.52;
        cy = height * 0.34;
        rx = Math.max(96, Math.min(width * 0.44, 305));
        ry = Math.max(36, Math.min(height * 0.18, 108));
      }

      if (svgRef.current) {
        svgRef.current.setAttribute('viewBox', `0 0 ${width} ${height}`);
      }
      if (ellipseRef.current) {
        ellipseRef.current.setAttribute('cx', String(cx));
        ellipseRef.current.setAttribute('cy', String(cy));
        ellipseRef.current.setAttribute('rx', String(rx));
        ellipseRef.current.setAttribute('ry', String(ry));
        ellipseRef.current.setAttribute('transform', `rotate(${TILT_DEG} ${cx} ${cy})`);
      }
    };

    const layout = (tSec: number) => {
      const count = ORBIT_TOOLS.length;

      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const baseAngle = (i / count) * Math.PI * 2;
        const theta = baseAngle + tSec * ORBIT_SPEED;

        const ex = Math.cos(theta) * rx;
        const ey = Math.sin(theta) * ry;
        const z = Math.sin(theta); // -1 (far behind head) -> +1 (close over laptop)

        // Tilt the ellipse diagonally from above the head (top-left) to over the laptop (bottom-right)
        const x = cx + ex * COS_TILT - ey * SIN_TILT;
        const y = cy + ex * SIN_TILT + ey * COS_TILT;

        const depth = (z + 1) * 0.5; // 0..1
        const scale = 0.64 + depth * 0.46; // 0.64 -> 1.10
        const opacity = 0.48 + depth * 0.52;
        const rotY = Math.cos(theta) * 24;
        const rotX = -Math.sin(theta) * 14;
        const zIndex = z >= 0 ? 20 + Math.round(depth * 10) : 1 + Math.round(depth * 8);

        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) perspective(700px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        const nextFilter =
          z < -0.25 ? `blur(${((-z - 0.25) * 1.4).toFixed(2)}px)` : 'none';
        if (lastBlur[i] !== nextFilter) {
          lastBlur[i] = nextFilter;
          el.style.filter = nextFilter;
        }
      }
    };

    measure();
    layout(elapsedSec);

    const resizeObserver = new ResizeObserver(() => {
      measure();
      layout(elapsedSec);
    });
    resizeObserver.observe(stage);
    const imgEl = characterWrapRef.current?.querySelector('img');
    const onImgLoad = () => {
      measure();
      layout(elapsedSec);
    };
    if (imgEl) {
      resizeObserver.observe(imgEl);
      imgEl.addEventListener('load', onImgLoad);
    }

    const tick = (now: number) => {
      if (!isVisible || !isPageVisible) {
        raf = 0;
        return;
      }
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      if (!isPausedRef.current) {
        elapsedSec += dt;
        layout(elapsedSec);
      }
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion) {
        layout(0);
        return;
      }
      if (!raf && isVisible && isPageVisible) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) startLoop();
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(stage);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
    };
    const onWindowBlur = () => {
      isPausedRef.current = false;
    };
    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        layout(0);
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    mql.addEventListener('change', onMotionChange);

    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (imgEl) {
        imgEl.removeEventListener('load', onImgLoad);
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      mql.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      onPointerEnter={() => {
        isPausedRef.current = true;
      }}
      onPointerLeave={(e) => {
        if (!e.currentTarget.contains(document.activeElement)) {
          isPausedRef.current = false;
        }
      }}
      onFocusCapture={() => {
        isPausedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (
          !e.currentTarget.contains(e.relatedTarget as Node) &&
          !e.currentTarget.matches(':hover')
        ) {
          isPausedRef.current = false;
        }
      }}
      className={`relative isolate ${className}`}
    >
      {/* Subtle diagonal orbital ring mathematically locked to the character bounds */}
      <svg
        ref={svgRef}
        viewBox="0 0 600 360"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible opacity-35 dark:opacity-25"
      >
        <ellipse
          ref={ellipseRef}
          cx="300"
          cy="180"
          rx="220"
          ry="80"
          fill="none"
          stroke="#FF5C00"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          transform={`rotate(${TILT_DEG} 300 180)`}
        />
      </svg>

      {/* Hero 3D character layer sits at z-10 between back (z<10) and front (z>=20) orbiting logos */}
      <div
        ref={characterWrapRef}
        className="relative z-10 flex w-full items-end justify-center lg:justify-end"
      >
        {children}
      </div>

      {/* 7 orbiting brand logos */}
      <div role="list" aria-label="Design and AI tools" className="contents">
        {ORBIT_TOOLS.map((tool, index) => (
          <div
            key={tool.name}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            role="listitem"
            tabIndex={0}
            title={tool.name}
            className="group pointer-events-auto absolute top-0 left-0 flex h-9 w-9 items-center justify-center rounded-xl border border-[#111110]/10 bg-white/95 p-1.5 shadow-[0_10px_24px_rgba(17,17,16,0.16)] outline-none backdrop-blur-md transition-[border-color,box-shadow] duration-200 hover:border-[#FF5C00] hover:shadow-[0_14px_32px_rgba(255,92,0,0.28)] focus-visible:border-[#FF5C00] focus-visible:ring-2 focus-visible:ring-[#FF5C00]/50 will-change-transform sm:h-11 sm:w-11 sm:rounded-2xl sm:p-2 md:h-12 md:w-12 lg:h-14 lg:w-14 lg:p-2.5"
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
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-[#141413] px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-white dark:text-[#141413]"
            >
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

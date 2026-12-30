import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, ArrowUp, Check, Copy, Download, Moon, Sun } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { EASE, Sprinkles } from './MotionPrimitives';
import { GlowingCursor } from './GlowingCursor';

const NAV_ITEMS = [
  { num: '01', label: 'Home', to: '/' },
  { num: '02', label: 'Work', to: '/work' },
  { num: '03', label: 'About', to: '/about' },
  { num: '04', label: 'Contact', to: '/contact' },
];

function buildRoundedStarPath(
  points = 10,
  outerR = 49,
  innerR = 37,
  round = 0.24
): string {
  const total = points * 2;
  const cx = 50;
  const cy = 50;
  const verts = Array.from({ length: total }, (_, i) => {
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  const segs: string[] = [];
  for (let i = 0; i < total; i++) {
    const prev = verts[(i - 1 + total) % total];
    const curr = verts[i];
    const next = verts[(i + 1) % total];
    const startX = curr.x + (prev.x - curr.x) * round;
    const startY = curr.y + (prev.y - curr.y) * round;
    const endX = curr.x + (next.x - curr.x) * round;
    const endY = curr.y + (next.y - curr.y) * round;
    segs.push(
      i === 0
        ? `M ${startX.toFixed(2)} ${startY.toFixed(2)}`
        : `L ${startX.toFixed(2)} ${startY.toFixed(2)}`
    );
    segs.push(
      `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}`
    );
  }
  segs.push('Z');
  return segs.join(' ');
}

const DECAGON_STAR_PATH = buildRoundedStarPath(10, 49, 37.5, 0.26);

function DecagonalStarBadge({
  line1,
  line2,
  className,
  rotateRange,
  rotateDuration,
  entranceDelay,
  containerRef,
}: {
  line1: string;
  line2: string;
  className: string;
  rotateRange: [number, number, number];
  rotateDuration: number;
  entranceDelay: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const badgeRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 520, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 520, damping: 24, mass: 0.4 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const REPEL_RADIUS = 110;
    const MAX_SHIFT = 68;

    const handleMove = (e: PointerEvent) => {
      const el = badgeRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Compute distance from pointer to the badge's RESTING center
      const curX = rawX.get();
      const curY = rawY.get();
      const centerX = rect.left + rect.width / 2 - curX;
      const centerY = rect.top + rect.height / 2 - curY;
      const dx = centerX - e.clientX;
      const dy = centerY - e.clientY;
      const dist = Math.hypot(dx, dy);

      if (dist < REPEL_RADIUS && dist > 0.001) {
        const strength = (REPEL_RADIUS - dist) / REPEL_RADIUS;
        const shift = strength * MAX_SHIFT;
        rawX.set((dx / dist) * shift);
        rawY.set((dy / dist) * shift);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    const handleLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    container.addEventListener('pointermove', handleMove);
    container.addEventListener('pointerleave', handleLeave);
    return () => {
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, [containerRef, rawX, rawY]);

  const handleTouchDodge = () => {
    rawX.set(className.includes('left') ? 42 : -42);
    rawY.set(className.includes('top') ? -28 : 28);
    window.setTimeout(() => {
      rawX.set(0);
      rawY.set(0);
    }, 180);
  };

  return (
    <motion.div
      ref={badgeRef}
      style={{ x, y }}
      onPointerDown={handleTouchDodge}
      className={`absolute z-10 cursor-default select-none will-change-transform ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        animate={{ rotate: rotateRange }}
        viewport={{ once: false }}
        transition={{
          opacity: { duration: 0.45, delay: entranceDelay },
          scale: { duration: 0.45, delay: entranceDelay },
          rotate: { duration: rotateDuration, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative flex h-16 w-16 items-center justify-center sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-32 lg:w-32"
      >
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
          aria-hidden="true"
        >
          <path d={DECAGON_STAR_PATH} fill="#FF5C00" />
        </svg>
        <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-2 text-center text-[8px] font-extrabold uppercase leading-[1.06] tracking-[0.04em] text-[#141413] sm:px-3 sm:text-[10px] md:text-xs">
          <span>{line1}</span>
          <span>{line2}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

function UntouchableCharacterBadge({
  src,
  alt,
  className,
  sizeClass,
  flipX = false,
  rotateRange,
  rotateDuration,
  entranceDelay,
  containerRef,
}: {
  src: string;
  alt: string;
  className: string;
  sizeClass: string;
  flipX?: boolean;
  rotateRange: [number, number, number];
  rotateDuration: number;
  entranceDelay: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const badgeRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 520, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 520, damping: 24, mass: 0.4 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const REPEL_RADIUS = 110;
    const MAX_SHIFT = 68;

    const handleMove = (e: PointerEvent) => {
      const el = badgeRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const curX = rawX.get();
      const curY = rawY.get();
      const centerX = rect.left + rect.width / 2 - curX;
      const centerY = rect.top + rect.height / 2 - curY;
      const dx = centerX - e.clientX;
      const dy = centerY - e.clientY;
      const dist = Math.hypot(dx, dy);

      if (dist < REPEL_RADIUS && dist > 0.001) {
        const strength = (REPEL_RADIUS - dist) / REPEL_RADIUS;
        const shift = strength * MAX_SHIFT;
        rawX.set((dx / dist) * shift);
        rawY.set((dy / dist) * shift);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    const handleLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    container.addEventListener('pointermove', handleMove);
    container.addEventListener('pointerleave', handleLeave);
    return () => {
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, [containerRef, rawX, rawY]);

  const handleTouchDodge = () => {
    rawX.set(className.includes('left') ? 42 : -42);
    rawY.set(className.includes('top') ? -28 : 28);
    window.setTimeout(() => {
      rawX.set(0);
      rawY.set(0);
    }, 180);
  };

  return (
    <motion.div
      ref={badgeRef}
      style={{ x, y }}
      onPointerDown={handleTouchDodge}
      className={`absolute z-10 cursor-default select-none will-change-transform ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        animate={{ rotate: rotateRange }}
        viewport={{ once: false }}
        transition={{
          opacity: { duration: 0.45, delay: entranceDelay },
          scale: { duration: 0.45, delay: entranceDelay },
          rotate: { duration: rotateDuration, repeat: Infinity, ease: 'easeInOut' },
        }}
        className={`relative flex items-center justify-center ${sizeClass}`}
      >
        <img
          src={src}
          alt={alt}
          className={`h-auto w-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.48)] select-none ${
            flipX ? '-scale-x-100' : ''
          }`}
        />
      </motion.div>
    </motion.div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const footerWordmarkRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('msk-theme') === 'dark';
  });
  const { pathname } = useLocation();
  const isOrangeHero =
    pathname.startsWith('/work') ||
    pathname.startsWith('/about') ||
    pathname.startsWith('/contact');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('msk-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    if (menuOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FAF9F6] text-[#111110] transition-colors duration-300 dark:bg-[#0F0F0E] dark:text-[#F5F4F0]">
      <GlowingCursor />
      {/* Full-width 100% blurred sticky header when scrolled */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#111110]/12 bg-[#FAF9F6]/75 py-3 shadow-[0_6px_28px_rgba(17,17,16,0.06)] backdrop-blur-xl dark:border-white/15 dark:bg-[#141413]/78'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-10">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#111110]/15 bg-white/85 text-sm font-medium text-[#111110] transition-colors hover:bg-[#111110] hover:text-white dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-[#111110] sm:h-auto sm:w-auto sm:px-4 sm:py-2"
          >
            <Menu className="h-4 w-4" strokeWidth={1.6} />
            <span className="hidden sm:inline">Menu</span>
          </button>

          <Link
            to="/"
            className={`font-display text-xl transition-colors sm:text-2xl md:text-3xl ${
              isOrangeHero && !scrolled
                ? 'text-[#111110] hover:text-white'
                : 'text-[#111110] hover:text-[#FF5C00] dark:text-white dark:hover:text-[#FF5C00]'
            }`}
          >
            {SITE.brand}
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {isOrangeHero && !scrolled ? (
              <Link
                to="/contact"
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#111110]"
              >
                <span className="hidden sm:inline">Let&apos;s talk</span>
                <span className="sm:hidden">Talk</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ) : (
              <span className="btn-sprinkle-wrap">
                <Sprinkles />
                <Link
                  to="/contact"
                  className="btn-water group inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-4 py-2.5 text-sm font-medium text-white transition-colors dark:bg-white dark:text-[#111110]"
                >
                  <span className="relative z-10 hidden sm:inline">Let&apos;s talk</span>
                  <span className="relative z-10 sm:hidden">Talk</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </span>
            )}

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#111110]/15 bg-white/85 text-[#111110] transition-colors hover:border-[#FF5C00] hover:text-[#FF5C00] dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-[#FF5C00] dark:hover:text-[#FF5C00] sm:inline-flex"
            >
              {isDark ? (
                <Sun className="h-4 w-4" strokeWidth={1.7} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen dark menu drawer with circular expand/collapse animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 64px 40px)' }}
            animate={{ opacity: 1, clipPath: 'circle(155% at 64px 40px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 64px 40px)' }}
            transition={{ duration: 0.58, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#141413] px-5 py-6 text-white md:px-12 md:py-10"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-2xl text-white sm:text-4xl md:text-5xl">
                {SITE.brand}
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsDark((d) => !d)}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={isDark ? 'Light mode' : 'Dark mode'}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#FF5C00] hover:text-[#FF5C00]"
                >
                  {isDark ? (
                    <Sun className="h-4 w-4" strokeWidth={1.7} />
                  ) : (
                    <Moon className="h-4 w-4" strokeWidth={1.7} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#111110]"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between gap-8 py-8 md:grid md:flex-none md:grid-cols-12 md:items-end md:gap-12 md:py-0">
              <nav className="md:col-span-7">
                <p className="mb-4 text-xs text-white/50">Where to next</p>
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + idx * 0.05, duration: 0.4, ease: EASE }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-baseline gap-4 py-1.5 transition-colors hover:text-[#FF5C00]"
                      >
                        <span className="tabular-nums text-sm text-[#FF5C00]">{item.num}</span>
                        <span className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
                          {item.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-6 border-t border-white/15 pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <div>
                  <p className="text-sm text-white/50 md:text-xs">Email</p>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mt-1.5 inline-flex max-w-full cursor-pointer items-center gap-2 text-lg font-medium text-white transition-colors hover:text-[#FF5C00] sm:text-xl md:mt-1 md:text-base"
                  >
                    <span className="break-all text-left md:break-normal">{SITE.email}</span>
                    {copied && <Check className="h-4 w-4 shrink-0 text-emerald-400" />}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5 md:gap-2">
                  {SITE.social.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-water rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white/90 transition-colors md:px-4 md:py-1.5 md:text-xs"
                    >
                      {s.label}
                    </a>
                  ))}
                  <a
                    href="https://drive.google.com/file/d/1VHNgcQeeNG66pRImpfs4UxXOwicOO6mQ/view?usp=drivesdk"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-water inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors md:px-4 md:py-1.5 md:text-xs"
                  >
                    <span>Resume</span>
                    <ArrowUpRight className="h-4 w-4 md:h-3.5 md:w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="text-xs text-white/40">© 2026 {SITE.brand}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="w-full flex-1 overflow-x-clip">{children}</main>

      {/* Fuzz®-inspired animated dark footer with centered full-width MSK-DESIGNS wordmark */}
      <footer className="relative z-20 w-full overflow-hidden bg-[#141413] text-white">
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-14 pb-10 sm:px-6 md:px-10 md:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="grid grid-cols-2 gap-x-6 gap-y-10 pb-12 sm:grid-cols-2 sm:gap-10 sm:pb-14 lg:grid-cols-4"
          >
            <div>
              <p className="mb-4 text-xs text-white/45">Pages</p>
              <ul className="space-y-2.5 text-sm text-white/85">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-[#FF5C00]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs text-white/45">Elsewhere</p>
              <ul className="space-y-2.5 text-sm text-white/85">
                {SITE.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#FF5C00]"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 min-w-0 lg:col-span-2">
              <p className="mb-4 text-xs text-white/45">Say hello</p>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                title={copied ? 'Copied' : 'Copy email'}
                className="group inline-flex max-w-full cursor-pointer items-center gap-2.5 text-base font-medium text-white transition-colors hover:text-[#FF5C00] sm:gap-3 sm:text-lg md:text-xl"
              >
                <span className="break-all text-left sm:break-normal">{SITE.email}</span>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/75 transition-colors group-hover:border-[#FF5C00] group-hover:text-[#FF5C00]">
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                  )}
                </span>
              </button>
              <p className="mt-2 text-sm text-white/50">
                Available for product design roles and select projects.
              </p>
            </div>
          </motion.div>

          {/* Centered full-width MSK-DESIGNS wordmark with staggered letter-by-letter Fuzz® reveal */}
          <div
            ref={footerWordmarkRef}
            className="relative flex w-full items-center justify-center overflow-visible border-t border-white/10 pt-12 pb-10 sm:pt-20 sm:pb-14 md:pt-24 md:pb-16 select-none"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.045 } },
              }}
              className="font-display flex w-full origin-center scale-y-[1.45] justify-center whitespace-nowrap text-center text-[13.5vw] leading-[0.86] tracking-tight text-white/95 sm:scale-y-[1.55] md:scale-y-[1.65] xl:text-[12.2vw]"
              aria-label={SITE.brand}
            >
              {SITE.brand.split('').map((ch, idx) => (
                <motion.span
                  key={`${ch}-${idx}`}
                  variants={{
                    hidden: { opacity: 0, y: '55%', filter: 'blur(14px)' },
                    visible: {
                      opacity: 1,
                      y: '0%',
                      filter: 'blur(0px)',
                      transition: { duration: 0.65, ease: EASE },
                    },
                  }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              ))}
            </motion.div>

            <DecagonalStarBadge
              line1="Complex"
              line2="B2B."
              className="left-[3%] top-[2%] sm:left-[3.5%] sm:top-[6%]"
              rotateRange={[-7, -3, -7]}
              rotateDuration={5.5}
              entranceDelay={0.25}
              containerRef={footerWordmarkRef}
            />

            <UntouchableCharacterBadge
              src="/images/footer-head-headphones.png"
              alt="3D designer head wearing headphones"
              className="right-[14%] top-[-2%] sm:right-[16%] sm:top-[0%]"
              sizeClass="w-12 sm:w-20 md:w-24 lg:w-28"
              flipX
              rotateRange={[5, -4, 5]}
              rotateDuration={5.2}
              entranceDelay={0.3}
              containerRef={footerWordmarkRef}
            />

            <UntouchableCharacterBadge
              src="/images/footer-head-headphones.png"
              alt="3D designer head wearing headphones"
              className="left-[16%] bottom-[-2%] sm:left-[18%] sm:bottom-[0%]"
              sizeClass="w-12 sm:w-20 md:w-24 lg:w-28"
              rotateRange={[-5, 4, -5]}
              rotateDuration={4.8}
              entranceDelay={0.4}
              containerRef={footerWordmarkRef}
            />

            <DecagonalStarBadge
              line1="Simple"
              line2="UX."
              className="right-[3%] bottom-[2%] sm:right-[3.5%] sm:bottom-[4%]"
              rotateRange={[5, 9, 5]}
              rotateDuration={5}
              entranceDelay={0.35}
              containerRef={footerWordmarkRef}
            />
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-white/45 sm:flex-row sm:items-center">
            <span>© 2026 {SITE.fullName}</span>
            <span>{SITE.brand}</span>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top button: compact icon by default, expands text smoothly on hover */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 12 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="group fixed right-6 bottom-6 z-40 inline-flex h-12 cursor-pointer items-center overflow-hidden rounded-full border border-[#111110]/15 bg-[#FAF9F6]/92 px-3.5 text-xs font-semibold text-[#111110] shadow-[0_8px_24px_rgba(0,0,0,0.16)] backdrop-blur-md transition-all duration-300 hover:border-[#FF5C00] hover:bg-[#FF5C00] hover:px-4 hover:text-white dark:border-white/20 dark:bg-[#1E1E1C]/92 dark:text-white dark:hover:border-[#FF5C00] dark:hover:bg-[#FF5C00]"
          >
            <ArrowUp className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:ml-2 group-hover:max-w-[110px] group-hover:opacity-100">
              Scroll to top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

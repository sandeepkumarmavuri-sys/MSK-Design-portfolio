import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CAPABILITIES,
  PROJECTS,
  ROLE_TITLES,
  SITE,
} from '../data/portfolio';
import {
  EASE,
  Eyebrow,
  PillButton,
  Reveal,
  RoleCycler,
  useTypewriter,
} from '../components/MotionPrimitives';
import { ProjectImage } from '../components/ProjectMockup';
import { DottedGradientBlob } from '../components/DottedGradientBlob';

/** Crisp looping typewriter heading: Your turn → Say hello → We'll build together */
const CTA_PHRASES = ['Your turn', 'Say hello', "We'll build together"] as const;

function TypingHeadline() {
  const displayed = useTypewriter(CTA_PHRASES, {
    typeSpeed: 68,
    deleteSpeed: 38,
    pauseMs: 1000,
    restartMs: 220,
  });

  return (
    <h2 className="font-display min-h-[1.08em] text-4xl sm:text-6xl md:text-8xl">
      <span>{displayed}</span>
      <span className="ml-1 inline-block h-[0.88em] w-[4px] animate-pulse bg-[#141413] align-middle md:w-[6px]" />
    </h2>
  );
}

const FLOATING_EMOJIS = [
  { emoji: '🚀', pos: 'top-[14%] left-[8%]', size: 'text-4xl md:text-6xl', depth: 1.4, rot: -12 },
  { emoji: '🎨', pos: 'top-[20%] right-[9%]', size: 'text-4xl md:text-5xl', depth: -1.1, rot: 14 },
  { emoji: '💡', pos: 'bottom-[24%] left-[12%]', size: 'text-3xl md:text-5xl', depth: -0.9, rot: 10 },
  { emoji: '✨', pos: 'bottom-[26%] right-[11%]', size: 'text-4xl md:text-6xl', depth: 1.3, rot: -10 },
  { emoji: '⚡', pos: 'top-[52%] left-[4%] hidden sm:flex', size: 'text-3xl md:text-4xl', depth: 0.8, rot: -18 },
  { emoji: '🎯', pos: 'top-[48%] right-[5%] hidden sm:flex', size: 'text-3xl md:text-5xl', depth: -1.2, rot: 16 },
];

function ParallaxEmoji({
  item,
  index,
  mouseX,
  mouseY,
}: {
  item: (typeof FLOATING_EMOJIS)[number];
  index: number;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(mouseX, (v) => v * item.depth);
  const yOffset = useTransform(mouseY, (v) => v * item.depth);

  return (
    <motion.div
      style={{ x, y: yOffset }}
      className={`absolute ${item.pos} ${item.size} z-20 will-change-transform`}
    >
      <motion.div
        animate={{
          y: [-6, 8, -6],
          rotate: [item.rot - 4, item.rot + 4, item.rot - 4],
        }}
        whileHover={{ scale: 1.25, rotate: item.rot + 12 }}
        transition={{
          y: { duration: 4.2 + index * 0.4, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 4.8 + index * 0.3, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="flex select-none items-center justify-center rounded-3xl bg-white/15 p-3 shadow-[0_18px_36px_rgba(0,0,0,0.18)] backdrop-blur-md ring-1 ring-white/25 md:p-4"
      >
        <span className="drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)]">{item.emoji}</span>
      </motion.div>
    </motion.div>
  );
}

function YourTurnInteractive() {
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 200, damping: 28, mass: 0.4 });
  const mouseY = useSpring(rawMouseY, { stiffness: 200, damping: 28, mass: 0.4 });
  const ringX = useTransform(mouseX, (v) => v * 1.1);
  const ringY = useTransform(mouseY, (v) => v * 1.1);
  const ctaX = useTransform(mouseX, (v) => v * 0.22);
  const ctaY = useTransform(mouseY, (v) => v * 0.22);
  const sectionRef = useRef<HTMLElement>(null);

  // Continuous scroll-linked motion from when this section enters until it leaves
  const { scrollYProgress: ctaProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const manY = useTransform(ctaProgress, [0, 0.45, 1], [150, 0, -25]);
  const manScale = useTransform(ctaProgress, [0, 0.5, 1], [0.95, 1, 1.03]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    rawMouseX.set(((e.clientX - r.left) / r.width - 0.5) * 38);
    rawMouseY.set(((e.clientY - r.top) / r.height - 0.5) * 26);
  };

  const handleLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative z-10 w-full overflow-hidden bg-[#FF5C00] px-5 pt-20 pb-0 text-center text-[#141413] sm:px-6 md:px-10 md:pt-28"
    >
      {/* Subtle geometric ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none absolute top-[34%] left-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 will-change-transform sm:h-[380px] sm:w-[380px] md:h-[560px] md:w-[560px]"
      />

      {/* Interactive floating 3D emoji orbs in the background */}
      {FLOATING_EMOJIS.map((item, idx) => (
        <ParallaxEmoji
          key={item.emoji}
          item={item}
          index={idx}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-4xl">
        <Reveal>
          <TypingHeadline />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-base text-[#141413]/85 md:text-lg">
            Hire me for your next project or to improve your product design.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-8 flex items-center justify-center">
          <motion.div style={{ x: ctaX, y: ctaY }} className="will-change-transform">
            <PillButton to="/contact" variant="light">
              Let&apos;s talk
            </PillButton>
          </motion.div>
        </Reveal>
      </div>

      {/* Continuous scroll-linked 3D man with only ~15% tucked below the section edge */}
      <motion.div
        style={{ y: manY, scale: manScale }}
        className="relative mx-auto mt-6 -mb-[6%] flex max-w-[680px] justify-center sm:mt-8 sm:-mb-[8%] md:-mb-[9%]"
      >
        <img
          src="/images/peeking-man.png"
          alt="3D designer wearing an ID card peeking up"
          loading="lazy"
          decoding="async"
          className="h-auto w-full max-w-[620px] object-contain object-bottom select-none"
        />
      </motion.div>
    </section>
  );
}

export default function Home() {
  // Exact dynamic horizontal scroll distance for tablet (md+) & desktop
  const workSectionRef = useRef<HTMLDivElement>(null);
  const workViewportRef = useRef<HTMLDivElement>(null);
  const workTrackRef = useRef<HTMLDivElement>(null);
  const [maxWorkScroll, setMaxWorkScroll] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!workViewportRef.current || !workTrackRef.current) return;
      const dist = Math.max(
        0,
        workTrackRef.current.scrollWidth - workViewportRef.current.clientWidth + 40,
      );
      setMaxWorkScroll(dist);
    };
    measure();
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 300);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, []);

  const { scrollYProgress: workProgress } = useScroll({
    target: workSectionRef,
    offset: ['start start', 'end end'],
  });
  const workX = useTransform(workProgress, [0, 1], [0, -maxWorkScroll]);
  const workBar = useTransform(workProgress, [0, 1], [0.12, 1]);

  // What I do: white section pinned at top while scrolling 01 → 04
  const capSectionRef = useRef<HTMLDivElement>(null);
  const [activeCap, setActiveCap] = useState(0);
  const { scrollYProgress: capProgress } = useScroll({
    target: capSectionRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return capProgress.on('change', (v) => {
      const idx = Math.min(3, Math.max(0, Math.floor(v * 3.999)));
      setActiveCap(idx);
    });
  }, [capProgress]);

  const handleCapClick = (idx: number) => {
    setActiveCap(idx);
    if (!capSectionRef.current) return;
    const rect = capSectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = capSectionRef.current.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      window.scrollTo({
        top: sectionTop + (idx / 3.4) * scrollable,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="w-full">
      {/* 1. HERO — Sticky on desktop so "The approach" slides smoothly up over it; normal flow on mobile/tablet so buttons are always reachable */}
      <section className="relative z-0 flex min-h-[100svh] w-full items-center overflow-hidden bg-[#FAF9F6] px-5 pt-20 pb-12 transition-colors dark:bg-[#0F0F0E] sm:px-6 sm:pt-24 sm:pb-14 md:px-10 md:pt-28 md:pb-16 lg:sticky lg:top-0 lg:min-h-[92vh] lg:pt-28 lg:pb-16">
        <DottedGradientBlob className="z-0" />
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="order-1 space-y-4 sm:space-y-5 lg:col-span-6 lg:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="text-base font-semibold text-[#D94C00] dark:text-[#FF7A2E] sm:text-xl lg:text-2xl"
            >
              <RoleCycler titles={ROLE_TITLES} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="font-display text-[clamp(2rem,6vw,4.6rem)] leading-[0.98] text-[#111110] dark:text-[#F5F4F0]"
            >
              Transforming B2B problems into{' '}
              <span className="text-[#FF5C00]">Stunning Digital Experiences</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
              className="max-w-lg text-sm leading-relaxed text-[#4A4945] dark:text-[#B8B6AF] sm:text-base lg:text-lg"
            >
              I turn data-heavy SaaS workflows and technical rules into usable software. Focused on
              AI-first product flows, clear information architecture, and shipping fast in Framer.
            </motion.p>

            {/* About me button removed; View work + Resume remain */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2"
            >
              <PillButton to="/work" variant="dark">
                View work
              </PillButton>
              <PillButton
                href={SITE.resumeUrl}
                variant="outline-dark"
              >
                Resume
              </PillButton>
            </motion.div>
          </div>

          {/* 3D designer working at desk illustration */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
            className="order-2 flex items-end justify-center lg:col-span-6 lg:justify-end"
          >
            <motion.img
              src="/images/hero-designer-desk.png"
              alt="3D designer working on laptop at desk"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-auto w-[118%] max-w-none -mx-[9%] object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.16)] select-none sm:mx-0 sm:w-[108%] sm:max-w-[720px] md:max-w-[820px] lg:w-[122%] lg:max-w-none lg:-mr-12 xl:w-[126%] xl:-mr-16"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. THE APPROACH — Compact orange rounded sheet sliding up over sticky Hero */}
      <section className="relative z-10 w-full overflow-x-clip rounded-t-[32px] bg-[#FF5C00] px-5 py-12 text-[#141413] shadow-[0_-24px_60px_rgba(0,0,0,0.16)] sm:rounded-t-[40px] sm:px-8 sm:py-16 md:rounded-t-[64px] md:px-10 md:py-20">
        <div className="mx-auto max-w-[1440px]">
          <Eyebrow onOrange>The approach</Eyebrow>

          <h2
            aria-label="We turn messy B2B logic into products people look at twice."
            className="font-display mt-6 flex flex-col gap-[0.28em] text-[clamp(2.25rem,9.8vw,5.6rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#141413] sm:text-[clamp(2.15rem,5.2vw,5.6rem)]"
          >
            {/* Line 1: left-aligned */}
            <motion.span
              initial={{ opacity: 0, filter: 'blur(14px)', x: -32 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="block text-left md:whitespace-nowrap"
            >
              We turn messy B2B
            </motion.span>

            {/* Line 2: indented right with glasses pill locked in proportion on the left */}
            <span className="flex flex-wrap items-center justify-start gap-[0.26em] sm:flex-nowrap sm:justify-end sm:pl-[5%] md:justify-start md:pl-[7%]">
              <motion.span
                initial={{ opacity: 0, scale: 0.72 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.06, rotate: -2 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
                className="relative inline-flex h-[0.94em] w-[2em] shrink-0 overflow-hidden rounded-full bg-white shadow-[0_12px_28px_rgba(0,0,0,0.14)] sm:h-[0.96em] sm:w-[2.15em] md:h-[0.98em] md:w-[2.2em]"
              >
                <img
                  src="/images/approach-pill-eyes.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.08] object-cover object-[50%_42%] select-none"
                />
              </motion.span>
              <motion.span
                initial={{ opacity: 0, filter: 'blur(14px)', x: 32 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.06, ease: EASE }}
                className="sm:whitespace-nowrap"
              >
                logic into products
              </motion.span>
            </span>

            {/* Line 3: right-aligned with headphones pill locked in proportion on the right */}
            <span className="flex flex-wrap items-center justify-start gap-[0.26em] sm:flex-nowrap sm:justify-end sm:pr-[1%] md:pr-[2%]">
              <motion.span
                initial={{ opacity: 0, filter: 'blur(14px)', x: -32 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
                className="sm:whitespace-nowrap"
              >
                people look at twice.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0.72 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.06, rotate: 2 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                className="relative inline-flex h-[0.94em] w-[2em] shrink-0 overflow-hidden rounded-full bg-white shadow-[0_12px_28px_rgba(0,0,0,0.14)] sm:h-[0.96em] sm:w-[2.15em] md:h-[0.98em] md:w-[2.2em]"
              >
                <img
                  src="/images/approach-pill-hair.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.08] object-cover object-[50%_92%] select-none"
                />
              </motion.span>
            </span>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[#141413]/20 pt-6 md:flex-row md:items-end"
          >
            <p className="max-w-xl text-base leading-relaxed text-[#141413]/85 md:text-lg">
              AI-first product design, B2B workflows, UI systems, and Framer builds—crafted by a
              designer who bridges computer science roots with human-centered UX.
            </p>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 border-b border-[#141413] pb-1 text-sm font-medium text-[#141413] transition-colors hover:border-white hover:text-white"
            >
              <span>About me</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3. CASE STUDIES — Horizontal Scroll + Progress Bar on Tablet (md+) & Desktop */}
      <section ref={workSectionRef} className="relative z-10 w-full bg-[#141413] text-white md:h-[260vh]">
        <div className="w-full overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-between md:px-10 md:py-16">
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow light>Selected work</Eyebrow>
              <Reveal>
                <h2 className="font-display mt-3 text-5xl sm:text-6xl md:text-7xl">
                  Case studies
                </h2>
              </Reveal>
            </div>
            <PillButton to="/work" variant="light">
              All projects
            </PillButton>
          </div>

          <div ref={workViewportRef} className="mx-auto my-8 w-full max-w-[1440px] overflow-x-auto pb-2 md:overflow-visible md:pb-0">
            {/* Tablet (md+) & Desktop scroll-linked horizontal track with card hover animations */}
            <motion.div
              ref={workTrackRef}
              style={{ x: workX }}
              className="hidden gap-6 md:flex md:w-max"
            >
              {PROJECTS.map((project, i) => (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group w-[82vw] max-w-[540px] shrink-0 rounded-2xl border border-white/10 bg-[#1E1E1C] p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5C00] hover:shadow-[0_20px_48px_rgba(255,92,0,0.16)] sm:w-[64vw] md:w-[50vw] lg:w-[40vw]"
                >
                  <ProjectImage src={project.image} alt={project.title} aspect="aspect-[16/11]" />
                  <div className="mt-4 flex items-start justify-between gap-4 px-2 pb-2">
                    <div>
                      <div className="tabular-nums text-xs text-white/55">
                        0{i + 1} · {project.category} · {project.year}
                      </div>
                      <h3 className="font-display mt-1 text-3xl text-white transition-colors group-hover:text-[#FF5C00]">
                        {project.shortTitle}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">
                        {project.tagline}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-white/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5C00]" />
                  </div>
                </Link>
              ))}
            </motion.div>

            {/* Mobile stack */}
            <div className="grid gap-6 md:hidden">
              {PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group rounded-2xl border border-white/10 bg-[#1E1E1C] p-3"
                >
                  <ProjectImage src={project.image} alt={project.title} aspect="aspect-[16/11]" />
                  <div className="mt-4 px-1 pb-1">
                    <div className="text-xs text-white/55">
                      {project.category} · {project.year}
                    </div>
                    <h3 className="font-display mt-1 text-2xl">{project.shortTitle}</h3>
                    <p className="mt-1 text-sm text-white/65">{project.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Progress bar visible on Tablet (md+) & Desktop */}
          <div className="mx-auto hidden w-full max-w-[1440px] items-center justify-between gap-6 md:flex">
            <span className="text-xs text-white/50">Scroll to browse</span>
            <div className="h-[2px] flex-1 overflow-hidden bg-white/15">
              <motion.div
                style={{ scaleX: workBar, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#FF5C00]"
              />
            </div>
            <span className="tabular-nums text-xs text-white/50">4 projects</span>
          </div>
        </div>
      </section>

      {/* 4. WHAT I DO — WHITE section with dark/orange compass & blurry number reveal */}
      <section
        ref={capSectionRef}
        className="relative z-10 bg-white text-[#111110] transition-colors dark:bg-[#0F0F0E] dark:text-[#F5F4F0] lg:h-[260vh]"
      >
        <div className="px-6 py-16 md:px-10 lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center lg:py-10">
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div>
                <Eyebrow>What I do</Eyebrow>
                <Reveal className="mt-3">
                  <h2 className="font-display text-5xl sm:text-6xl md:text-7xl">
                    Four things I focus on
                  </h2>
                </Reveal>
              </div>

              <div className="border-t border-[#111110]/12 pt-6 dark:border-white/15">
                <div className="tabular-nums text-sm text-[#FF5C00]">
                  {CAPABILITIES[activeCap].number} / 04
                </div>
                <motion.div
                  key={activeCap}
                  initial={{ opacity: 0, filter: 'blur(10px)', y: 12 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="mt-2"
                >
                  <h3 className="font-display text-4xl sm:text-5xl">
                    {CAPABILITIES[activeCap].title}
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-[#4A4945] dark:text-[#B8B6AF] md:text-lg">
                    {CAPABILITIES[activeCap].description}
                  </p>
                </motion.div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {CAPABILITIES.map((cap, idx) => (
                    <button
                      key={cap.number}
                      type="button"
                      onClick={() => handleCapClick(idx)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                        idx === activeCap
                          ? 'bg-[#FF5C00] text-[#141413]'
                          : 'bg-[#111110]/6 text-[#111110] hover:bg-[#111110]/12 dark:bg-white/10 dark:text-white dark:hover:bg-white/20'
                      }`}
                    >
                      {cap.number} · {cap.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center lg:col-span-6">
              <div className="relative flex h-[270px] w-[270px] items-center justify-center sm:h-[380px] sm:w-[380px] md:h-[440px] md:w-[440px] lg:h-[500px] lg:w-[500px]">
                {/* Fixed north pointer */}
                <div className="absolute -top-3 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center">
                  <div className="h-5 w-5 rotate-45 bg-[#FF5C00] shadow-md" />
                  <div className="-mt-1 h-4 w-0.5 bg-[#FF5C00]" />
                </div>

                {/* Outer subtle compass ring */}
                <div className="pointer-events-none absolute inset-0 rounded-full border border-[#111110]/12 dark:border-white/15" />

                {/* Rotating compass bezel with 24 ticks + cardinal labels */}
                <motion.div
                  animate={{ rotate: activeCap * 90 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="relative h-[92%] w-[92%] rounded-full border-2 border-[#111110]/20 bg-[#FAF9F6] dark:border-white/25 dark:bg-[#1A1A18]"
                >
                  {Array.from({ length: 24 }).map((_, t) => {
                    const isMajor = t % 6 === 0;
                    return (
                      <div
                        key={t}
                        style={{ transform: `rotate(${t * 15}deg)` }}
                        className="pointer-events-none absolute inset-0 flex justify-center"
                      >
                        <span
                          className={`mt-1.5 rounded-full ${
                            isMajor
                              ? 'h-4 w-[3px] bg-[#FF5C00]'
                              : 'h-2.5 w-[1.5px] bg-[#111110]/25 dark:bg-white/30'
                          }`}
                        />
                      </div>
                    );
                  })}

                  <div className="pointer-events-none absolute top-10 bottom-10 left-1/2 w-px -translate-x-1/2 bg-[#111110]/10 dark:bg-white/10" />
                  <div className="pointer-events-none absolute left-10 right-10 top-1/2 h-px -translate-y-1/2 bg-[#111110]/10 dark:bg-white/10" />

                  {CAPABILITIES.map((cap, idx) => {
                    const positions = [
                      'top-8 left-1/2 -translate-x-1/2',
                      'right-7 top-1/2 -translate-y-1/2 rotate-90',
                      'bottom-8 left-1/2 -translate-x-1/2 rotate-180',
                      'left-7 top-1/2 -translate-y-1/2 -rotate-90',
                    ];
                    return (
                      <button
                        key={cap.number}
                        type="button"
                        onClick={() => handleCapClick(idx)}
                        className={`absolute cursor-pointer text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:text-sm ${
                          positions[idx]
                        } ${
                          idx === activeCap
                            ? 'text-[#FF5C00]'
                            : 'text-[#111110]/45 hover:text-[#111110] dark:text-white/45 dark:hover:text-white'
                        }`}
                      >
                        {cap.shortLabel}
                      </button>
                    );
                  })}
                </motion.div>

                {/* Rotating subtle compass needle */}
                <motion.div
                  animate={{ rotate: activeCap * 90 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="pointer-events-none absolute flex h-[56%] w-2 flex-col items-center justify-between"
                >
                  <div className="h-0 w-0 border-x-[6px] border-b-[16px] border-x-transparent border-b-[#FF5C00]" />
                  <div className="h-0 w-0 border-x-[6px] border-t-[16px] border-x-transparent border-t-[#111110]/30 dark:border-t-white/30" />
                </motion.div>

                {/* Center hub with BLUR scroll transition when number changes */}
                <button
                  type="button"
                  onClick={() => handleCapClick((activeCap + 1) % 4)}
                  className="absolute z-10 flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-full bg-[#141413] text-white shadow-[0_16px_40px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-[1.03] dark:bg-[#FAF9F6] dark:text-[#111110] sm:h-40 sm:w-40"
                >
                  <motion.span
                    key={activeCap}
                    initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="font-display text-6xl text-[#FF5C00] sm:text-7xl"
                  >
                    {CAPABILITIES[activeCap].number}
                  </motion.span>
                  <span className="text-[11px] font-medium opacity-70">Scroll or tap</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PLAYFUL INTERACTIVE CTA (How I work removed) */}
      <YourTurnInteractive />
    </div>
  );
}

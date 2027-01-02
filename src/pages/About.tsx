import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  CAPABILITIES,
  EDUCATION,
  EXPERIENCE,
  ROLE_TITLES,
  SITE,
} from '../data/portfolio';
import { EASE, Eyebrow, PillButton, Reveal, RoleCycler } from '../components/MotionPrimitives';

function ExperienceItem({
  exp,
  index,
  isLast,
}: {
  exp: (typeof EXPERIENCE)[number];
  index: number;
  isLast: boolean;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ['start 78%', 'end 45%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const fromRight = index % 2 === 0;

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, x: fromRight ? 72 : -72, filter: 'blur(5px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.95, ease: EASE }}
      className="grid gap-6 py-10 md:grid-cols-12"
    >
      {/* Left column: Date + Company + Scroll-linked vertical progress bar underneath */}
      <div className="flex flex-col md:col-span-3">
        <div className="tabular-nums text-xs font-medium text-[#D94C00] dark:text-[#FF8A4C]">
          {exp.period}
        </div>
        {exp.link ? (
          <a
            href={exp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-semibold text-[#111110] transition-colors hover:text-[#FF5C00] dark:text-white"
          >
            {exp.company}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <div className="mt-1 text-sm font-semibold text-[#111110] dark:text-white">
            {exp.company}
          </div>
        )}

        {/* Vertical scroll progress bar directly below company name */}
        {!isLast && (
          <div className="relative mt-5 ml-1 hidden min-h-[72px] w-[2px] flex-1 overflow-hidden rounded-full bg-[#111110]/12 dark:bg-white/15 md:block">
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: '50% 0%' }}
              className="h-full w-full bg-[#FF5C00]"
            />
          </div>
        )}
      </div>

      {/* Right column: Role + Highlights revealed on scroll */}
      <div className="md:col-span-9">
        <h3 className="font-display text-3xl text-[#111110] dark:text-white">{exp.role}</h3>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4A4945] dark:text-[#B8B6AF] md:text-base">
          {exp.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5C00]" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <div>
      <section data-cursor-theme="orange" className="w-full overflow-hidden bg-[#FF5C00] px-5 pt-28 pb-0 text-[#141413] sm:px-6 md:px-10 md:pt-32">
        <div className="mx-auto grid max-w-[1440px] items-end gap-4 md:grid-cols-12">
          <div className="pb-6 md:col-span-6 md:pb-28">
            <Eyebrow onOrange>About</Eyebrow>
            <Reveal className="mt-4">
              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl">{SITE.fullName}</h1>
            </Reveal>
            <div className="mt-3 text-xl font-medium text-[#141413]/90 sm:text-2xl">
              <RoleCycler titles={ROLE_TITLES} />
            </div>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#141413]/85 md:text-lg">
                I bridge complex technical workflows and calm human interfaces—combining a computer
                science degree with B2B SaaS product design and AI-first prototyping.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative flex items-end justify-center md:col-span-6 md:justify-end">
            <img
              src="/images/peeking-man.png"
              alt="3D designer character"
              loading="eager"
              decoding="async"
              className="h-auto w-[108%] max-w-none translate-y-[15%] object-contain object-bottom select-none sm:w-[112%] md:w-[122%] lg:w-[118%] md:-mr-6 lg:-mr-10"
            />
          </Reveal>
        </div>
      </section>

      <section className="w-full overflow-x-clip bg-[#FAF9F6] px-5 py-16 transition-colors dark:bg-[#0F0F0E] sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <Eyebrow>Experience</Eyebrow>
          <Reveal className="mt-4">
            <h2 className="font-display text-5xl text-[#111110] dark:text-white sm:text-6xl">
              Where I have worked
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-[#111110]/10 border-t border-[#111110]/10 dark:divide-white/10 dark:border-white/10">
            {EXPERIENCE.map((exp, idx) => (
              <ExperienceItem
                key={`${exp.role}-${exp.period}`}
                exp={exp}
                index={idx}
                isLast={idx === EXPERIENCE.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities styled as Fuzz® /studio Services ("What we make.") with alternating left/right fade-in */}
      <section data-cursor-theme="orange" className="w-full overflow-x-clip bg-[#FF5C00] px-5 py-16 text-[#141413] sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <Eyebrow onOrange>Capabilities</Eyebrow>
          <Reveal className="mt-4">
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl">What I make</h2>
          </Reveal>

          <div className="mt-14 divide-y divide-[#141413]/20 border-y border-[#141413]/20">
            {CAPABILITIES.map((cap, idx) => {
              const fromLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={cap.number}
                  initial={{ opacity: 0, x: fromLeft ? -72 : 72, filter: 'blur(5px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.95, delay: idx * 0.08, ease: EASE }}
                  className="group grid gap-4 py-8 transition-colors duration-200 hover:bg-black/5 md:grid-cols-12 md:items-baseline md:gap-8 md:px-4 md:py-10"
                >
                  <div className="font-display tabular-nums text-4xl text-[#141413]/45 transition-colors group-hover:text-[#141413] md:col-span-2 md:text-5xl">
                    {cap.number}
                  </div>
                  <h3 className="font-display text-3xl text-[#141413] sm:text-4xl md:col-span-5 md:text-5xl">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#141413]/85 md:col-span-5 md:text-base">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full overflow-x-clip bg-[#FAF9F6] px-5 py-16 transition-colors dark:bg-[#0F0F0E] sm:px-6 sm:py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <Eyebrow>Education</Eyebrow>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.degree} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-[#111110]/10 bg-white p-7 dark:border-white/10 dark:bg-[#1C1C1A]">
                  <div className="tabular-nums text-xs font-medium text-[#D94C00] dark:text-[#FF8A4C]">
                    {edu.period}
                  </div>
                  <h3 className="font-display mt-2 text-3xl text-[#111110] dark:text-white">
                    {edu.degree}
                  </h3>
                  <div className="mt-1 text-sm font-medium text-[#4A4945] dark:text-[#B8B6AF]">
                    {edu.school}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E6C66] dark:text-[#9E9C94]">
                    {edu.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <PillButton to="/work" variant="dark">
              Explore my work
            </PillButton>
            <PillButton href={SITE.resumeUrl} variant="outline-dark">
              Resume
            </PillButton>
          </div>
        </div>
      </section>
    </div>
  );
}

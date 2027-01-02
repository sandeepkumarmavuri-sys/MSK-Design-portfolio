import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { EASE, Eyebrow } from '../components/MotionPrimitives';
import { ProjectImage } from '../components/ProjectMockup';

const FILTERS = ['All', 'AI', 'B2B SaaS', 'B2C', 'Concept'] as const;

export default function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const line1ScrollX = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const line2ScrollX = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <div>
      <section
        ref={heroRef}
        data-cursor-theme="orange"
        className="w-full overflow-x-clip bg-[#FF5C00] px-5 pt-28 pb-16 text-[#141413] sm:px-6 md:px-10 md:pt-40 md:pb-24"
      >
        <div className="mx-auto max-w-[1440px]">
          <Eyebrow onOrange>Work</Eyebrow>
          <motion.h1
            style={{ opacity: headingOpacity }}
            className="font-display mt-4 text-5xl leading-[0.95] sm:text-7xl md:text-8xl"
          >
            <motion.span
              style={{ x: line1ScrollX }}
              className="block"
            >
              <motion.span
                initial={{ opacity: 0, x: -72, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.05, ease: EASE }}
                className="inline-block"
              >
                The work I&apos;ve
              </motion.span>
            </motion.span>
            <motion.span
              style={{ x: line2ScrollX }}
              className="block"
            >
              <motion.span
                initial={{ opacity: 0, x: 72, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.05, delay: 0.14, ease: EASE }}
                className="inline-block"
              >
                proud of
              </motion.span>
            </motion.span>
          </motion.h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#141413]/85 md:text-lg">
            B2B SaaS systems, AI-first product flows, mobile compliance workflows, and concepts.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((item, idx) => (
              <motion.button
                key={item}
                type="button"
                initial={{ opacity: 0, y: 14, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE }}
                onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  filter === item
                    ? 'bg-[#141413] text-white'
                    : 'bg-[#141413]/15 text-[#141413] hover:bg-[#141413]/25'
                }`}
              >
                {item}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full overflow-x-clip bg-[#FAF9F6] px-5 py-16 transition-colors dark:bg-[#0F0F0E] sm:px-6 sm:py-20 md:px-10 md:py-24">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 sm:gap-10 md:grid-cols-2">
          {visible.map((project, idx) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: EASE }}
              className="min-w-0"
            >
              <Link to={`/work/${project.slug}`} className="group block min-w-0">
                <div className="overflow-hidden rounded-2xl border border-[#111110]/10 bg-white p-1.5 transition-colors duration-200 group-hover:border-[#FF5C00] dark:border-white/10 dark:bg-[#1C1C1A] sm:p-2">
                  <ProjectImage src={project.image} alt={project.title} aspect="aspect-[16/11]" />
                </div>
                <div className="mt-4 flex min-w-0 items-start justify-between gap-3 px-1 sm:gap-4">
                  <div className="min-w-0">
                    <div className="text-xs text-[#6E6C66] dark:text-[#8C8A82]">
                      {project.category} · {project.dateLabel}
                    </div>
                    <h2 className="font-display mt-1 text-2xl text-[#111110] transition-colors group-hover:text-[#FF5C00] dark:text-[#F5F4F0] sm:text-3xl">
                      {project.shortTitle}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A4945] dark:text-[#B8B6AF]">
                      {project.tagline}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#D94C00] dark:text-[#FF8A4C]">
                      {project.impactLine}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#6E6C66] transition-colors group-hover:text-[#FF5C00] dark:text-[#8C8A82]" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

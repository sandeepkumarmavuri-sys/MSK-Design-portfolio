import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { CASE_STUDIES, type CaseFrame, type FrameTone } from '../data/caseStudies';
import { PillButton, Reveal } from '../components/MotionPrimitives';
import { ProjectImage } from '../components/ProjectMockup';

const FRAME_STYLES: Record<FrameTone, { wrap: string; dot: string; caption: string }> = {
  problem: {
    wrap: 'bg-[#FEF2F2] border-[#DC2626]/15 dark:bg-[#2A1616] dark:border-[#F87171]/25',
    dot: 'bg-[#DC2626] dark:bg-[#F87171]',
    caption: 'text-[#991B1B] dark:text-[#FCA5A5]',
  },
  solution: {
    wrap: 'bg-[#F0FDF4] border-[#16A34A]/15 dark:bg-[#132419] dark:border-[#4ADE80]/25',
    dot: 'bg-[#16A34A] dark:bg-[#4ADE80]',
    caption: 'text-[#166534] dark:text-[#86EFAC]',
  },
  neutral: {
    wrap: 'bg-[#F2F0EC] border-[#111110]/10 dark:bg-[#1C1C1A] dark:border-white/10',
    dot: 'bg-[#111110]/40 dark:bg-white/40',
    caption: 'text-[#4A4945] dark:text-[#B8B6AF]',
  },
};

function FramedMedia({ frame }: { frame: CaseFrame }) {
  const tone = FRAME_STYLES[frame.tone];

  // Unslopped 60/40 split exploration / decision layout
  if (frame.splitTitle && frame.splitBody) {
    return (
      <Reveal className="grid w-full min-w-0 items-end gap-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-6 lg:gap-8">
        <figure className={`min-w-0 rounded-2xl border p-2.5 sm:p-4 ${tone.wrap}`}>
          <figcaption className={`mb-2.5 flex items-center gap-2 text-xs font-medium sm:mb-3 ${tone.caption}`}>
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`} />
            <span className="break-words">{frame.caption}</span>
          </figcaption>
          <div className="overflow-hidden rounded-xl bg-white dark:bg-[#141413]">
            <img
              src={frame.src}
              alt={frame.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full max-w-full object-contain"
            />
          </div>
        </figure>
        <div className="min-w-0 space-y-2 pb-1">
          <h4 className="font-display text-xl text-[#111111] dark:text-white sm:text-2xl">
            {frame.splitTitle}
          </h4>
          <p className="text-sm leading-relaxed text-[#4A4945] dark:text-[#B8B6AF]">
            {frame.splitBody}
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal className="w-full min-w-0">
      <figure className={`w-full min-w-0 rounded-2xl border p-2.5 sm:p-4 ${tone.wrap}`}>
        <figcaption className={`mb-2.5 flex items-center gap-2 text-xs font-medium sm:mb-3 ${tone.caption}`}>
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`} />
          <span className="break-words">{frame.caption}</span>
        </figcaption>
        <div className="overflow-hidden rounded-xl bg-white dark:bg-[#141413]">
          <img
            src={frame.src}
            alt={frame.alt}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full max-w-full object-contain"
          />
        </div>
      </figure>
    </Reveal>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  const detail = slug ? CASE_STUDIES[slug] : undefined;
  const [activeId, setActiveId] = useState<string>('overview');

  useEffect(() => {
    if (!detail) return;
    setActiveId(detail.sections[0]?.id || 'overview');

    const ids: string[] = [];
    detail.sections.forEach((s) => {
      ids.push(s.id);
      s.subsections?.forEach((sub) => ids.push(sub.id));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [detail]);

  if (!project || !detail) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF9F6] px-6 pt-28 text-center dark:bg-[#0F0F0E]">
        <h1 className="font-display text-6xl text-[#111110] dark:text-white">
          Case study not found
        </h1>
        <div className="mt-6">
          <PillButton to="/work" variant="dark">
            Back to work
          </PillButton>
        </div>
      </section>
    );
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div className="w-full overflow-x-clip bg-white text-[#111111] transition-colors dark:bg-[#111111] dark:text-[#F5F4F0]">
      {/* Fuzz® full-bleed electric orange hero band */}
      <section className="w-full overflow-x-clip bg-[#FF5C00] px-5 pt-28 pb-14 text-[#141413] sm:px-6 md:px-10 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-[1320px]">
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 text-sm text-[#141413]/80 transition-colors hover:text-[#141413]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span>Work</span>
            <span className="opacity-50">/</span>
            <span className="font-medium text-[#141413]">{project.shortTitle}</span>
          </Link>

          <Reveal className="mt-8">
            <h1 className="font-display max-w-4xl text-4xl leading-[0.98] text-[#141413] sm:text-5xl md:text-6xl lg:text-7xl">
              {detail.title}
            </h1>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-8 grid max-w-3xl grid-cols-2 gap-5 border-t border-[#141413]/20 pt-6 sm:mt-10 sm:grid-cols-3 sm:gap-6">
              {detail.meta.map((m) => (
                <div key={m.label} className="min-w-0">
                  <div className="text-xs text-[#141413]/70">{m.label}</div>
                  <div className="mt-1 break-words text-sm font-medium text-[#141413]">{m.value}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cover image framed cleanly right across the Fuzz® orange-to-white seam */}
      <div className="w-full bg-gradient-to-b from-[#FF5C00] from-50% to-transparent to-50% px-5 sm:px-6 md:px-10">
        <div className="mx-auto w-full max-w-[1320px]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[#111111]/10 bg-white p-1.5 dark:border-white/10 dark:bg-[#1A1A1A] sm:p-2">
              <img
                src={detail.coverImage}
                alt={detail.coverAlt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full max-w-full rounded-xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Mobile & Tablet compact section jump bar */}
      <div className="w-full border-b border-[#111110]/10 px-5 pt-8 pb-4 dark:border-white/10 sm:px-6 md:px-10 lg:hidden">
        <nav
          aria-label="Jump to section"
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {detail.sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#FF5C00] text-[#141413]'
                    : 'bg-[#111110]/6 text-[#4A4945] dark:bg-white/10 dark:text-[#B8B6AF]'
                }`}
              >
                {section.eyebrow}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Existing sticky TOC + reading column structure on clean white canvas */}
      <div className="mx-auto grid w-full max-w-[1320px] gap-10 px-5 pt-14 pb-20 sm:px-6 md:px-10 lg:grid-cols-[200px_1fr] lg:gap-14 lg:pt-20 lg:pb-24">
        {/* Sticky Left Sidebar: Breadcrumb + 2-level Table of Contents */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="text-xs font-medium text-[#6E6C66] dark:text-[#9E9C94]">
              On this page
            </div>

            <nav aria-label="Case study contents" className="space-y-3">
              {detail.sections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <div key={section.id} className="space-y-2">
                    <a
                      href={`#${section.id}`}
                      className={`relative block text-sm transition-colors ${
                        isActive
                          ? 'font-medium text-[#FF5C00]'
                          : 'text-[#6E6C66] hover:text-[#111111] dark:text-[#8E8C84] dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute -left-3.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 bg-[#FF5C00]" />
                      )}
                      {section.eyebrow}
                    </a>
                    {section.subsections && (
                      <div className="space-y-1.5 pl-3">
                        {section.subsections.map((sub) => {
                          const subActive = activeId === sub.id;
                          return (
                            <a
                              key={sub.id}
                              href={`#${sub.id}`}
                              className={`relative block text-xs transition-colors ${
                                subActive
                                  ? 'font-medium text-[#FF5C00]'
                                  : 'text-[#8C8A82] hover:text-[#111111] dark:hover:text-white'
                              }`}
                            >
                              {subActive && (
                                <span className="absolute -left-3.5 top-1/2 h-1 w-1 -translate-y-1/2 bg-[#FF5C00]" />
                              )}
                              {sub.label.replace(/^\d+\s*\/\s*/, '')}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Reading Column (Single comfortable measure) */}
        <article className="mx-auto w-full min-w-0 max-w-[720px] space-y-12 sm:space-y-16">

          {/* Structured Sections (1px divider + eyebrow + punchy H2 + prose + color-coded frames) */}
          {detail.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-6">
              <div className="border-t border-[#111110]/12 pt-5 dark:border-white/12">
                <div className="text-xs font-medium text-[#6E6C66] dark:text-[#9E9C94]">
                  {section.eyebrow}
                </div>
              </div>

              <Reveal>
                <h2 className="font-display text-3xl text-[#111110] dark:text-white sm:text-4xl">
                  {section.heading}
                </h2>
              </Reveal>

              {section.body && (
                <Reveal delay={0.05}>
                  <p className="text-base leading-relaxed text-[#4A4945] dark:text-[#B8B6AF]">
                    {section.body}
                  </p>
                </Reveal>
              )}

              {/* Compact inline impact strip inside Overview */}
              {section.bullets && (
                <Reveal delay={0.08}>
                  <div className="grid gap-4 rounded-xl border border-[#111110]/10 bg-white p-5 dark:border-white/10 dark:bg-[#1C1C1A] sm:grid-cols-3">
                    {section.bullets.map((b) => (
                      <div key={b.label}>
                        <div className="text-xs text-[#6E6C66] dark:text-[#9E9C94]">{b.label}</div>
                        <div className="mt-1 text-sm font-semibold text-[#D94C00] dark:text-[#FF8A4C]">
                          {b.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}

              {/* Section-level media frames */}
              {section.frames && (
                <div className="space-y-6 pt-2">
                  {section.frames.map((frame) => (
                    <FramedMedia key={frame.src + frame.caption} frame={frame} />
                  ))}
                </div>
              )}

              {/* Subsections (tight 16px card cadence like Rachel Chen 01/02/03) */}
              {section.subsections && (
                <div className="space-y-12 pt-4">
                  {section.subsections.map((sub) => (
                    <div key={sub.id} id={sub.id} className="scroll-mt-28 space-y-4">
                      <div className="tabular-nums text-xs font-semibold text-[#FF5C00]">
                        {sub.label}
                      </div>
                      <Reveal>
                        <h3 className="font-display text-2xl text-[#111110] dark:text-white sm:text-3xl">
                          {sub.heading}
                        </h3>
                      </Reveal>
                      <Reveal delay={0.04}>
                        <p className="text-base leading-relaxed text-[#4A4945] dark:text-[#B8B6AF]">
                          {sub.body}
                        </p>
                      </Reveal>
                      <div className="space-y-4 pt-1">
                        {sub.frames.map((frame) => (
                          <FramedMedia key={frame.src + frame.caption} frame={frame} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 2-Column Equal-Width Reflection Grid */}
              {section.reflections && (
                <Reveal delay={0.06}>
                  <div className="grid gap-6 pt-2 sm:grid-cols-2">
                    {section.reflections.map((r) => (
                      <div
                        key={r.title}
                        className="space-y-2 rounded-xl border border-[#111110]/10 bg-white p-5 dark:border-white/10 dark:bg-[#1C1C1A]"
                      >
                        <h3 className="font-display text-xl text-[#111110] dark:text-white">
                          {r.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#4A4945] dark:text-[#B8B6AF]">
                          {r.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
            </section>
          ))}

          {/* External article & optional Figma prototype links */}
          <div className="flex flex-wrap gap-3 border-t border-[#111110]/10 pt-8 dark:border-white/10">
            <PillButton href={detail.mediumUrl} variant="dark">
              Read full article on Medium
            </PillButton>
            {detail.prototypeUrl && (
              <PillButton href={detail.prototypeUrl} variant="outline-dark">
                {detail.prototypeLabel || 'View prototype'}
              </PillButton>
            )}
          </div>

          {/* Horizontal-scroll More Projects mini cards */}
          <div className="w-full min-w-0 border-t border-[#111110]/10 pt-10 dark:border-white/10">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-[#6E6C66] dark:text-[#B8B6AF]">
                More projects
              </div>
              <span className="text-xs text-[#6E6C66] dark:text-[#B8B6AF]">Scroll →</span>
            </div>
            <div className="mt-5 flex w-full snap-x snap-mandatory gap-3.5 overflow-x-auto pb-4 sm:gap-4">
              {otherProjects.map((item) => (
                <Link
                  key={item.slug}
                  to={`/work/${item.slug}`}
                  className="group w-[78vw] max-w-[290px] shrink-0 snap-start rounded-2xl border border-[#111110]/10 bg-white p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5C00] hover:shadow-[0_14px_32px_rgba(255,92,0,0.14)] dark:border-white/10 dark:bg-[#1E1E1C] sm:w-[270px] md:w-[290px]"
                >
                  <ProjectImage src={item.image} alt={item.title} aspect="aspect-[16/10]" />
                  <div className="mt-3 flex items-start justify-between gap-2 px-1 pb-1">
                    <div>
                      <div className="text-[11px] text-[#6E6C66] dark:text-[#B8B6AF]">
                        {item.category} · {item.year}
                      </div>
                      <div className="font-display mt-0.5 text-xl text-[#111110] transition-colors group-hover:text-[#FF5C00] dark:text-white">
                        {item.shortTitle}
                      </div>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#6E6C66] transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF5C00]" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

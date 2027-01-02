import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Unified GSAP + ScrollTrigger hook scoped to a container ref.
 * - `[data-gsap-blur]` elements smoothly blur-fade IN when entering the viewport
 *   and blur-fade OUT when leaving, every time (`toggleActions: 'play reverse play reverse'`).
 * - Honors `prefers-reduced-motion` and cleans up cleanly via `ctx.revert()`.
 */
export function useGsapScrollMotion(scopeRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scopeRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const blurTargets = gsap.utils.toArray<HTMLElement>('[data-gsap-blur]');
      blurTargets.forEach((el) => {
        const delay = Number(el.dataset.gsapDelay || 0);
        const isHero = el.dataset.gsapHero === 'true';

        if (isHero) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 28, filter: 'blur(7px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.9,
              delay,
              ease: 'power3.out',
            },
          );
        } else {
          gsap.fromTo(
            el,
            { opacity: 0, y: 28, filter: 'blur(7px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.78,
              delay,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'bottom 8%',
                toggleActions: 'play reverse play reverse',
              },
            },
          );
        }
      });

      const batchTargets = gsap.utils.toArray<HTMLElement>('[data-gsap-batch]');
      if (batchTargets.length > 0) {
        gsap.set(batchTargets, { opacity: 0, y: 26, filter: 'blur(6px)' });
        ScrollTrigger.batch(batchTargets, {
          start: 'top 92%',
          end: 'bottom 8%',
          interval: 0.08,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.75,
              stagger: 0.08,
              ease: 'power3.out',
              overwrite: true,
            });
          },
          onLeave: (batch) => {
            gsap.to(batch, {
              opacity: 0,
              y: -18,
              filter: 'blur(6px)',
              duration: 0.5,
              stagger: 0.04,
              ease: 'power2.in',
              overwrite: true,
            });
          },
          onEnterBack: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.75,
              stagger: 0.08,
              ease: 'power3.out',
              overwrite: true,
            });
          },
          onLeaveBack: (batch) => {
            gsap.to(batch, {
              opacity: 0,
              y: 26,
              filter: 'blur(6px)',
              duration: 0.5,
              stagger: 0.04,
              ease: 'power2.in',
              overwrite: true,
            });
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [scopeRef]);
}

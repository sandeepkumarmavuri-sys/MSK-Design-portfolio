import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Eyebrow({
  children,
  light = false,
  onOrange = false,
  className = '',
}: {
  children: React.ReactNode;
  light?: boolean;
  onOrange?: boolean;
  className?: string;
}) {
  const textClass = onOrange
    ? 'text-[#141413]/80'
    : light
      ? 'text-white/80'
      : 'text-[#4A4945] dark:text-[#B8B6AF]';
  const dotClass = onOrange
    ? 'bg-[#141413]'
    : light
      ? 'bg-white'
      : 'bg-[#FF5C00]';

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)', x: -16 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 0.48, ease: EASE }}
      className={`inline-flex items-center gap-2 text-xs font-medium ${textClass} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      <span>{children}</span>
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)', y }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration: 0.56, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, filter: 'blur(8px)', y: 20 },
        visible: {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          transition: { duration: 0.52, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Shared looping typewriter hook with configurable speeds and pause duration.
 */
export function useTypewriter(
  phrases: readonly string[],
  {
    typeSpeed = 62,
    deleteSpeed = 36,
    pauseMs = 1000,
    restartMs = 220,
  }: {
    typeSpeed?: number;
    deleteSpeed?: number;
    pauseMs?: number;
    restartMs?: number;
  } = {},
): string {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index];
    if (!current) return;

    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && displayed === current) {
      delay = pauseMs;
    } else if (deleting && displayed === '') {
      delay = restartMs;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1));
        } else {
          setDeleting(true);
        }
      } else if (displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, deleting, index, phrases, typeSpeed, deleteSpeed, pauseMs, restartMs]);

  return displayed;
}

/**
 * Crisp looping typewriter animation for the 3 role titles with a 1-second pause on each.
 */
export function RoleCycler({
  titles,
  className = '',
}: {
  titles: readonly string[];
  className?: string;
}) {
  const displayed = useTypewriter(titles);

  return (
    <span className={`inline-flex min-h-[1.3em] items-center ${className}`} aria-live="polite">
      <span>{displayed}</span>
      <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-current align-middle" />
    </span>
  );
}

export function Sprinkles() {
  return (
    <>
      <span aria-hidden="true" className="btn-sprinkle sp-1" />
      <span aria-hidden="true" className="btn-sprinkle sp-2" />
      <span aria-hidden="true" className="btn-sprinkle sp-3" />
      <span aria-hidden="true" className="btn-sprinkle sp-4" />
      <span aria-hidden="true" className="btn-sprinkle sp-5" />
      <span aria-hidden="true" className="btn-sprinkle sp-6" />
    </>
  );
}

export function PillButton({
  to,
  href,
  download,
  children,
  variant = 'dark',
  icon = 'arrow',
  className = '',
  onClick,
}: {
  to?: string;
  href?: string;
  download?: boolean | string;
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'outline-dark' | 'outline-light';
  icon?: 'arrow' | 'download';
  className?: string;
  onClick?: () => void;
}) {
  const styles: Record<string, string> = {
    dark: 'bg-[#111110] text-white dark:bg-[#F5F4F0] dark:text-[#111110]',
    light: 'bg-white text-[#111110]',
    'outline-dark':
      'border border-[#111110]/20 bg-transparent text-[#111110] dark:border-white/25 dark:text-white',
    'outline-light': 'border border-white/40 bg-white/10 text-white',
  };

  const IconEl =
    icon === 'download' ? (
      <Download className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
    ) : (
      <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    );

  const inner = (
    <span className="btn-sprinkle-wrap">
      <Sprinkles />
      <span
        className={`btn-water group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 ${styles[variant]} ${className}`}
      >
        <span className="relative z-10">{children}</span>
        {IconEl}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className="inline-block">
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={download ? undefined : '_blank'}
        rel={download ? undefined : 'noopener noreferrer'}
        onClick={onClick}
        className="inline-block"
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className="inline-block cursor-pointer">
      {inner}
    </button>
  );
}

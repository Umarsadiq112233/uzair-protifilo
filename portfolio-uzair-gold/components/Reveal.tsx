'use client';
import { m, type Variants } from 'framer-motion';

type Props = { children: React.ReactNode; delay?: number; y?: number; x?: number; className?: string };

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: '-60px' } as const;

/** Scroll-reveal wrapper: fades + slides in once when it enters the viewport. */
export default function Reveal({ children, delay = 0, y = 28, x = 0, className }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </m.div>
  );
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
const item: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
};

/** Parent that staggers its <StaggerItem> children when scrolled into view. */
export function Stagger({ children, className, stagger = 0.08, delay = 0 }: { children: React.ReactNode; className?: string; stagger?: number; delay?: number }) {
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={viewport} variants={container(stagger, delay)}>
      {children}
    </m.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <m.div className={className} variants={item}>{children}</m.div>;
}

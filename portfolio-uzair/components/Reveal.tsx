'use client';
import { m } from 'framer-motion';

type Props = { children: React.ReactNode; delay?: number; y?: number; className?: string };

/** Scroll-reveal wrapper: fades + slides in once when it enters the viewport. */
export default function Reveal({ children, delay = 0, y = 28, className }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

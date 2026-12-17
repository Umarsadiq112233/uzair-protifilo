'use client';
import { m } from 'framer-motion';
import Reveal from './Reveal';

type Props = { label: string; title: string; sub?: string; align?: 'center' | 'left' };

/** Small blue label, title with a gradient last word, and an animated underline bar. */
export default function SectionHeading({ label, title, sub, align = 'center' }: Props) {
  const words = title.split(' ');
  const last = words.pop();
  const center = align === 'center';
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : ''}>
      <Reveal><p className="eyebrow">{label}</p></Reveal>
      <Reveal delay={0.08}><h2 className="h2">{words.join(' ')} <span className="gradient-text">{last}</span></h2></Reveal>
      <m.span
        className={`mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple ${center ? 'mx-auto origin-center' : 'origin-left'}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      {sub && <Reveal delay={0.16}><p className="mt-4 text-sm text-slate-400 sm:text-base">{sub}</p></Reveal>}
    </div>
  );
}

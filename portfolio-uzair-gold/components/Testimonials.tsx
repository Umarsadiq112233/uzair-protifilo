'use client';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { testimonials } from '@/lib/data';

const variants = {
  enter: (d: number) => ({ opacity: 0, x: 70 * d }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: -70 * d }),
};

export default function Testimonials() {
  const [[i, dir], set] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = useCallback((d: number) => set(([cur]) => [(cur + d + n) % n, d]), [n]);

  useEffect(() => {
    if (paused || n < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused, go, n, i]);

  if (!n) return null;
  const t = testimonials[i];

  return (
    <section id="testimonials" className="section">
      <div className="container-x max-w-4xl">
        <SectionHeading label="Testimonials" title="Testimonials" sub="What my clients say about me." />

        <Reveal delay={0.1} className="mt-12">
          <div className="flex items-center gap-3 sm:gap-5" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="glass flex h-11 w-11 shrink-0 items-center justify-center !rounded-full transition-all hover:scale-110 hover:border-brand-gold/60 hover:text-white"><ChevronLeft size={20} /></button>
            <div className="glass relative min-h-[230px] flex-1 overflow-hidden p-6 sm:min-h-[200px] sm:p-8">
              <Quote className="absolute right-6 top-5 text-brand-amber/30" size={48} />
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <m.figure key={i} custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, ease: 'easeOut' }} className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-brand-amber font-display text-2xl font-bold text-[#1a1203] ring-4 ring-white/10">{t.name[0]}</span>
                  <div>
                    <blockquote className="text-sm leading-relaxed text-slate-300 sm:text-base">&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption className="mt-4"><span className="block text-sm font-semibold text-white">{t.name}</span><span className="block text-xs text-slate-500">{t.role}</span></figcaption>
                  </div>
                </m.figure>
              </AnimatePresence>
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="glass flex h-11 w-11 shrink-0 items-center justify-center !rounded-full transition-all hover:scale-110 hover:border-brand-gold/60 hover:text-white"><ChevronRight size={20} /></button>
          </div>
          <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((_, k) => (
              <button key={k} role="tab" aria-selected={k === i} aria-label={`Testimonial ${k + 1}`} onClick={() => set([k, k > i ? 1 : -1])}
                className={`h-2 rounded-full transition-all duration-300 ${k === i ? 'w-7 bg-gradient-to-r from-brand-gold to-brand-amber' : 'w-2 bg-white/20 hover:bg-white/40'}`} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

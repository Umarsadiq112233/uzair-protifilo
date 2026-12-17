'use client';
import { m } from 'framer-motion';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';
import { experience } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x max-w-4xl">
        <SectionHeading label="My Journey" title="Experience" sub="Three years scaling Amazon businesses, plus my education." />

        <div className="relative mt-14">
          {/* Timeline line draws itself as it scrolls into view */}
          <m.div
            aria-hidden
            className="absolute bottom-0 left-[27px] top-0 w-px origin-top bg-gradient-to-b from-brand-gold via-brand-amber to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <ol className="space-y-8">
            {experience.map((e, i) => (
              <li key={e.role} className="relative flex gap-5 sm:gap-7">
                <Reveal delay={i * 0.1} x={-20} y={0} className="relative z-10 shrink-0">
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white font-display text-sm font-extrabold text-amber-600 shadow-[0_0_30px_-4px_rgba(250,204,21,0.8)]">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full border border-brand-gold" aria-hidden />
                    {e.badge}
                  </span>
                </Reveal>
                <Reveal delay={0.1 + i * 0.1} x={40} y={0} className="min-w-0 flex-1">
                  <SpotlightCard className="p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-brand-gold/40">
                    <p className="text-xs font-semibold text-brand-gold">{e.period}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">{e.role}</h3>
                    <p className="text-sm text-slate-500">{e.org}</p>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-400 marker:text-brand-amber">
                      {e.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

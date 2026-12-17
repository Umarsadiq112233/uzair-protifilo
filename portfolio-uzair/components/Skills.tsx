'use client';
import { m } from 'framer-motion';
import Reveal from './Reveal';
import { skillChips, skillGroups } from '@/lib/data';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Skills</p>
          <h2 className="h2">Tools I build with</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.1}>
              <div className="glass h-full p-6">
                <h3 className="mb-5 font-display text-lg font-semibold text-white">{g.title}</h3>
                <ul className="space-y-5">
                  {g.items.map((s) => (
                    <li key={s.name}>
                      <div className="mb-2 flex justify-between text-sm"><span className="text-slate-200">{s.name}</span><span className="text-slate-500">{s.level}%</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100} aria-label={s.name}>
                        <m.div
                          className="h-full origin-left rounded-full bg-gradient-to-r from-brand-amber to-brand-orange"
                          style={{ width: `${s.level}%` }}
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, margin: '-40px' }}
                          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-8 flex flex-wrap justify-center gap-2.5">
          {skillChips.map((c) => (
            <span key={c} className="rounded-full border border-line bg-white/[0.03] px-4 py-1.5 text-sm text-slate-300 transition-colors hover:border-brand-orange/60 hover:text-white">{c}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

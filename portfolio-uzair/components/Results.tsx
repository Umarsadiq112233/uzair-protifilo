import { CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import { results, stats } from '@/lib/data';

export default function Results() {
  return (
    <section id="results" className="section">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Results &amp; Stats</p>
          <h2 className="h2">Proven, hands-on Amazon experience</h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="glass p-6 text-center">
              <p className="gradient-text font-display text-4xl font-bold sm:text-5xl">{s.value}{s.suffix}</p>
              <p className="mt-2 text-sm text-slate-400">{s.label}</p>
            </div>
          ))}
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {results.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="glass h-full p-6 transition-transform duration-300 hover:-translate-y-1.5">
                <CheckCircle2 className="text-brand-amber" size={24} />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

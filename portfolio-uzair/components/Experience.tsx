import Reveal from './Reveal';
import { experience } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <p className="eyebrow">Experience</p>
          <h2 className="h2">Hands-on Amazon FBA experience</h2>
        </Reveal>

        <ol className="relative mt-12 space-y-8 border-l border-line pl-8">
          {experience.map((e, i) => (
            <li key={e.role} className="relative">
              <span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-4 border-bg bg-gradient-to-br from-brand-amber to-brand-orange" />
              <Reveal delay={i * 0.1}>
                <div className="glass p-6">
                  <p className="text-xs font-medium text-brand-amber">{e.period}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">{e.role}</h3>
                  <p className="text-sm text-slate-500">{e.org}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-400 marker:text-brand-orange">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

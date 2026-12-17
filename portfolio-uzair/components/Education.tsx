import { GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import { education } from '@/lib/data';

export default function Education() {
  return (
    <section id="education" className="section !pt-0">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <p className="eyebrow">Education</p>
          <h2 className="h2">Academic background</h2>
        </Reveal>
        <div className="mt-10 space-y-4">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <div className="glass flex items-center gap-5 p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-amber/25 to-brand-orange/25 text-brand-amber"><GraduationCap size={26} /></span>
                <div>
                  <p className="text-xs font-medium text-brand-amber">{e.period}</p>
                  <h3 className="font-display text-lg font-semibold text-white">{e.degree}</h3>
                  <p className="text-sm text-slate-500">{e.school}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

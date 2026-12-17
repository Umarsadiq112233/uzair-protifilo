import { Quote } from 'lucide-react';
import Reveal from './Reveal';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section id="testimonials" className="section">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Testimonials</p>
          <h2 className="h2">Kind words</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <figure className="glass flex h-full flex-col p-6">
                <Quote className="text-brand-orange" size={26} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-amber to-brand-orange text-sm font-bold text-white">{t.name[0]}</span>
                  <span><span className="block text-sm font-semibold text-white">{t.name}</span><span className="block text-xs text-slate-500">{t.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

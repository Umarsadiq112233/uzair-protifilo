import { Search, FileText, Target, Ship, Palette, Package } from 'lucide-react';
import Reveal from './Reveal';
import { services } from '@/lib/data';

const icons = { search: Search, filetext: FileText, target: Target, ship: Ship, palette: Palette, package: Package };

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Services</p>
          <h2 className="h2">Everything you need to grow on Amazon</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <div className="glass group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-amber/50 hover:shadow-[0_24px_60px_-28px_rgba(245,158,11,0.5)]">
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-amber/25 to-brand-orange/25 text-brand-amber transition-colors group-hover:text-white"><Icon size={22} /></span>
                  <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

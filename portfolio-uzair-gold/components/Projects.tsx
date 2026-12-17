import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import Magnetic from './Magnetic';
import Reveal, { Stagger, StaggerItem } from './Reveal';
import { projects, site } from '@/lib/data';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading align="left" label="My Work" title="Featured Projects" sub="What I deliver for Amazon brands, from research to scale." />
          <Reveal><Magnetic href={site.linkedin} external className="btn-ghost shrink-0">View LinkedIn <ArrowRight size={16} /></Magnetic></Reveal>
        </div>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {projects.map((p) => (
            <StaggerItem key={p.title}>
              <SpotlightCard className="group h-full transition-all duration-500 hover:-translate-y-2 hover:border-brand-amber/50 hover:shadow-[0_24px_60px_-24px_rgba(245,158,11,0.55)]">
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={p.image} alt={`${p.title} preview`} fill sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] text-white backdrop-blur">{p.tag}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-white">{p.title}</h3>
                      <ArrowUpRight size={18} className="shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-amber" />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{p.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => <li key={t} className="rounded-md border border-line bg-white/[0.05] px-2 py-0.5 text-[11px] text-slate-300">{t}</li>)}
                    </ul>
                  </div>
                </a>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

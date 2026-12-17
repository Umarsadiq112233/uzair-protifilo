import { Smartphone, Flame, Database, Server, Globe, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { Stagger, StaggerItem } from './Reveal';
import { services } from '@/lib/data';

const icons = { smartphone: Smartphone, flame: Flame, database: Database, server: Server, globe: Globe, rocket: Rocket };

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading label="My Services" title="What I Offer" sub="Reliable and professional services to grow your business." />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <StaggerItem key={s.title}>
                <SpotlightCard className="group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/50 hover:shadow-[0_24px_60px_-28px_rgba(79,140,255,0.6)]">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/25 to-brand-purple/25 text-brand-blue transition-all duration-500 group-hover:rotate-[10deg] group-hover:scale-110 group-hover:text-white"><Icon size={22} /></span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{s.text}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

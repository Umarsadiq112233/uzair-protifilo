import { Search, FileText, Target, Palette } from 'lucide-react';
import { FaAmazon } from 'react-icons/fa';
import { SiAlibabadotcom } from 'react-icons/si';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { Stagger, StaggerItem } from './Reveal';
import { services } from '@/lib/data';

const icons = { search: Search, filetext: FileText, target: Target, ship: SiAlibabadotcom, palette: Palette, package: FaAmazon };

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading label="My Services" title="What I Offer" sub="Everything you need to launch and scale on Amazon." />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <StaggerItem key={s.title}>
                <SpotlightCard className="group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold/50 hover:shadow-[0_24px_60px_-28px_rgba(250,204,21,0.6)]">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gold/25 to-brand-amber/25 text-brand-gold transition-all duration-500 group-hover:rotate-[10deg] group-hover:scale-110 group-hover:text-brand-gold"><Icon size={22} /></span>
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

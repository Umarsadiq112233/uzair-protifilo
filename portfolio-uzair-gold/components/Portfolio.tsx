import Link from 'next/link';
import { ArrowRight, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import Flag from './Flag';
import { Stagger, StaggerItem } from './Reveal';
import { marketplaces, launchCount } from '@/lib/portfolio';

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="container-x">
        <SectionHeading label="Portfolio" title="Amazon Marketplace Portfolio" sub="Product launches across five Amazon marketplaces. Pick a marketplace to explore its products." />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6" stagger={0.08}>
          {marketplaces.map((m, i) => {
            const n = launchCount(m);
            return (
              <StaggerItem key={m.slug} className={`lg:col-span-2 ${i === 3 ? 'lg:col-start-2' : ''}`}>
                <SpotlightCard className="group h-full transition-all duration-500 hover:-translate-y-2 hover:border-brand-amber/50 hover:shadow-[0_24px_60px_-24px_rgba(245,158,11,0.55)]">
                  <Link href={`/portfolio/${m.slug}`} className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <Flag code={m.flag} name={m.name} className="h-8 w-12" />
                      <span className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-[11px] font-medium text-brand-gold">{m.domain}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">{m.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.blurb}</p>
                    <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold"><Rocket size={18} /></span>
                      <div className="leading-tight">
                        <p className="font-display text-2xl font-bold text-brand-gold">{n}</p>
                        <p className="text-xs text-slate-500">{n === 1 ? 'Product launch' : 'Product launches'}</p>
                      </div>
                      <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-brand-gold">
                        View Portfolio <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

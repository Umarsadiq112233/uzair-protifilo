import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowUpRight, Rocket } from 'lucide-react';
import PortfolioShell from '@/components/PortfolioShell';
import Flag from '@/components/Flag';
import SpotlightCard from '@/components/SpotlightCard';
import { marketplaces, getMarketplace, launchCount } from '@/lib/portfolio';

type P = { params: Promise<{ market: string }> };

export const generateStaticParams = () => marketplaces.map((m) => ({ market: m.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = getMarketplace((await params).market);
  return { title: m ? `${m.name} Portfolio` : 'Portfolio' };
}

export default async function MarketPage({ params }: P) {
  const m = getMarketplace((await params).market);
  if (!m) notFound();
  const n = launchCount(m);

  return (
    <PortfolioShell back={{ href: '/#portfolio', label: 'All marketplaces' }}>
      <div className="flex flex-wrap items-center gap-5">
        <Flag code={m.flag} name={m.name} className="h-10 w-16" />
        <div>
          <p className="eyebrow !mb-1">Marketplace Portfolio</p>
          <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">{m.name}</h1>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-4 py-2 text-sm text-brand-gold sm:ml-auto"><Rocket size={16} /> {n} {n === 1 ? 'product launch' : 'product launches'}</span>
      </div>
      <p className="mt-5 max-w-2xl text-slate-400">{m.blurb}</p>

      <h2 className="mt-14 font-display text-2xl font-bold text-white">Products</h2>
      {m.products.length === 0 ? (
        <div className="glass mt-6 p-10 text-center text-slate-400">Product case studies for this marketplace are coming soon.</div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {m.products.map((p) => (
            <SpotlightCard key={p.slug} className="group transition-all duration-500 hover:-translate-y-2 hover:border-brand-amber/50">
              <Link href={`/portfolio/${m.slug}/${p.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 360px, (min-width:640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] text-white backdrop-blur">{p.category}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
                    <ArrowUpRight size={18} className="shrink-0 text-slate-500 transition-colors group-hover:text-brand-amber" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-brand-gold">View case study</p>
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      )}

      {m.proof && m.proof.length > 0 && (
        <>
          <h2 className="mt-14 font-display text-2xl font-bold text-white">Seller Central screenshots</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {m.proof.map((s) => (
              <figure key={s.src} className="glass overflow-hidden p-3">
                <Image src={s.src} alt={s.caption} width={600} height={1000} className="h-auto w-full rounded-xl" />
                <figcaption className="mt-3 text-center text-xs text-slate-400">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}
    </PortfolioShell>
  );
}

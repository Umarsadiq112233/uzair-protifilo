import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import PortfolioShell from '@/components/PortfolioShell';
import Flag from '@/components/Flag';
import { marketplaces, getMarketplace, getProduct } from '@/lib/portfolio';

type P = { params: Promise<{ market: string; product: string }> };

export const generateStaticParams = () => marketplaces.flatMap((m) => m.products.map((p) => ({ market: m.slug, product: p.slug })));
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { market, product } = await params;
  const m = getMarketplace(market);
  const p = m && getProduct(m, product);
  return { title: p ? `${p.name} Case Study` : 'Case Study' };
}

const Block = ({ title, items }: { title: string; items: string[] }) =>
  items.length > 0 ? (
    <section className="glass p-6">
      <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-sm text-slate-300"><Check size={16} className="mt-0.5 shrink-0 text-brand-gold" />{t}</li>
        ))}
      </ul>
    </section>
  ) : null;

export default async function ProductPage({ params }: P) {
  const { market, product } = await params;
  const m = getMarketplace(market);
  const p = m && getProduct(m, product);
  if (!m || !p) notFound();

  const info = [
    ['Marketplace', m.name],
    ['Launch date', p.launch.date],
    ['ASIN', p.launch.asin],
    ['Price', p.launch.price],
  ].filter((r): r is [string, string] => !!r[1]);

  return (
    <PortfolioShell back={{ href: `/portfolio/${m.slug}`, label: m.name }}>
      <div className="flex items-center gap-3"><Flag code={m.flag} name={m.name} /><span className="rounded-full bg-brand-gold/10 px-3 py-1 text-xs text-brand-gold">{p.category}</span></div>
      <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">{p.name}</h1>
      <p className="mt-4 max-w-2xl text-slate-400">{p.summary}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
          <Image src={p.image} alt={p.name} fill priority sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
        </div>
        <div className="space-y-6">
          <section className="glass p-6">
            <h2 className="font-display text-xl font-semibold text-white">Launch information</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              {info.map(([k, v]) => (<div key={k}><dt className="text-xs text-slate-500">{k}</dt><dd className="font-medium text-white">{v}</dd></div>))}
            </dl>
            {p.launch.notes && p.launch.notes.length > 0 && <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">{p.launch.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
          </section>
          {p.results.length > 0 && (
            <section className="glass p-6">
              <h2 className="font-display text-xl font-semibold text-white">Performance results</h2>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {p.results.map((r) => (<div key={r.label} className="rounded-xl bg-[#111a2e] p-4"><dd className="font-display text-2xl font-bold text-brand-gold">{r.value}</dd><dt className="mt-1 text-xs text-slate-400">{r.label}</dt></div>))}
              </dl>
            </section>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Block title="Listing optimization" items={p.listing} />
        <Block title="PPC strategy" items={p.ppc} />
      </div>

      {p.gallery && p.gallery.length > 0 && (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {p.gallery.map((g) => (
            <figure key={g.src} className="glass overflow-hidden p-3">
              <Image src={g.src} alt={g.caption} width={800} height={800} className="h-auto w-full rounded-xl" />
              <figcaption className="mt-3 text-center text-xs text-slate-400">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </PortfolioShell>
  );
}

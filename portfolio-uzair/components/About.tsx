import Image from 'next/image';
import { MapPin, Briefcase, Globe } from 'lucide-react';
import Reveal from './Reveal';
import { site, stats } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rotate-3 rounded-3xl bg-gradient-to-br from-brand-amber/40 to-brand-orange/40 blur-sm" />
            {/* Swap /avatar.svg for your photo: put avatar.jpg in /public and change the src. */}
            <Image src="/avatar.svg" alt="Portrait of Muhammad Uzair" width={480} height={480} unoptimized className="relative h-full w-full rounded-3xl border border-line object-cover" />
          </div>
        </Reveal>

        <div>
          <Reveal><p className="eyebrow">About me</p><h2 className="h2">Helping brands scale on Amazon</h2></Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 leading-relaxed text-slate-400">
              I&apos;m <strong className="text-slate-200">{site.name}</strong>, an Amazon FBA specialist from Peshawar, Pakistan. For {site.years} years I&apos;ve been
              managing and scaling Amazon businesses across multiple marketplaces, from finding the right product to ranking, advertising and growing it.
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">
              As a <strong className="text-slate-200">brand owner in the US marketplace</strong>, I work with the same tools and challenges my clients face. I hold a
              Bachelor&apos;s in Computer Science, which helps me approach Amazon with data, structure and automation in mind.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-6 flex flex-wrap gap-3 text-sm">
            {[[MapPin, 'Peshawar, Pakistan'], [Briefcase, `${site.years} years on Amazon FBA`], [Globe, 'Multiple marketplaces']].map(([Icon, text]) => {
              const I = Icon as typeof MapPin;
              return <span key={text as string} className="glass inline-flex items-center gap-2 px-4 py-2 text-slate-300"><I size={15} className="text-brand-amber" />{text as string}</span>;
            })}
          </Reveal>
          <Reveal delay={0.3} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="glass p-4 text-center">
                <p className="gradient-text font-display text-3xl font-bold">{s.value}{s.suffix}</p>
                <p className="mt-1 text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

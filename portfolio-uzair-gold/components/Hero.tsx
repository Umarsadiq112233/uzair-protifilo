import Image from 'next/image';
import { ArrowRight, MapPin, Briefcase, Layers, MousePointerClick, Search } from 'lucide-react';
import Magnetic from './Magnetic';
import Counter from './Counter';
import { FaAmazon } from 'react-icons/fa';
import { photo } from '@/lib/photo';
import { expertise, site } from '@/lib/data';

const delay = (s: number) => ({ animationDelay: `${s}s` });

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div className="absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-brand-gold/15 blur-[120px]" aria-hidden />
      <div className="absolute -right-32 bottom-0 -z-10 h-[520px] w-[520px] rounded-full bg-brand-amber/25 blur-[130px]" aria-hidden />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display font-bold leading-[1.1] text-white">
            <span className="block overflow-hidden text-3xl sm:text-5xl">
              <span className="inline-block animate-word-in" style={delay(0.7)}>Hello, I&apos;m</span>
            </span>
            <span className="block overflow-hidden pb-2 text-5xl sm:text-7xl">
              <span className="inline-block animate-word-in" style={delay(0.85)}>Muhammad</span>{' '}
              <span className="gradient-text inline-block bg-[length:200%_auto] [animation:wordIn_.8s_cubic-bezier(.22,1,.36,1)_1s_both,gradientX_6s_ease_infinite]">Uzair</span>
            </span>
            <span className="mt-2 block min-h-[1.3em] text-xl font-semibold text-slate-200 sm:text-3xl">
              <span className="gradient-text">Amazon Private Label &amp; PPC Specialist</span>
            </span>
          </h1>
          <p className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-slate-400 sm:text-lg" style={delay(1.2)}>
            I help brands grow on Amazon through strategic private label management, PPC campaign optimization, listing SEO, and data-driven brand growth strategies.
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-4" style={delay(1.35)}>
            <Magnetic href="#contact" className="btn-primary">Hire Me <ArrowRight size={16} /></Magnetic>
            <Magnetic href="#portfolio" className="btn-ghost">View Projects</Magnetic>
          </div>

          <ul className="mt-8 flex animate-fade-up flex-wrap gap-2" style={delay(1.45)} aria-label="Main expertise">
            {expertise.map((e) => <li key={e} className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-medium text-brand-gold sm:text-sm">{e}</li>)}
          </ul>

          <dl className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-4 text-sm" style={delay(1.5)}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold"><Briefcase size={18} /></span>
              <div><dt className="font-display text-xl font-bold text-white"><Counter value={site.years} suffix="+" /></dt><dd className="text-xs text-slate-500">Years Experience</dd></div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-amber/15 text-brand-amber"><Layers size={18} /></span>
              <div><dt className="font-display text-xl font-bold text-white"><Counter value={6} /></dt><dd className="text-xs text-slate-500">Core Services</dd></div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold"><MapPin size={18} /></span>
              <div><dt className="font-display text-base font-semibold text-white">Peshawar,</dt><dd className="text-xs text-slate-500">Pakistan</dd></div>
            </div>
          </dl>
        </div>

        {/* Portrait with rotating gold glow ring + floating chips */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] animate-fade-in [animation-delay:.6s]">
          <div className="absolute -inset-3 animate-spin-slow rounded-[3rem] bg-[conic-gradient(from_0deg,#facc15,#f59e0b,transparent_40%,#facc15)] opacity-70 blur-xl" aria-hidden />
          <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-brand-gold/30 bg-gradient-to-b from-[#141a36] to-[#0b0f24]">
            <div className="absolute left-1/2 top-[14%] h-[62%] w-[78%] -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-gold/40 to-brand-amber/10 blur-[2px]" aria-hidden />
            <div className="absolute left-1/2 top-[14%] h-[62%] w-[78%] -translate-x-1/2 rounded-full border border-brand-gold/40" aria-hidden />
            <Image src={photo.src} alt="Muhammad Uzair, Amazon Private Label & PPC Specialist" fill priority unoptimized={photo.isPlaceholder} sizes="(min-width:1024px) 400px, 80vw" className="object-contain object-bottom" />
          </div>
          {[
            { I: FaAmazon, label: 'Amazon', c: 'text-[#ff9900]', pos: '-right-3 top-10 sm:-right-8', d: '0s' },
            { I: MousePointerClick, label: 'PPC', c: 'text-orange-400', pos: '-right-3 top-1/2 -translate-y-1/2 sm:-right-8', d: '-2s' },
            { I: Search, label: 'SEO', c: 'text-emerald-400', pos: '-right-3 bottom-12 sm:-right-8', d: '-4s' },
          ].map(({ I, label, c, pos, d }) => (
            <div key={label} className={`absolute ${pos}`}>
              <div className="glass animate-float flex h-14 w-14 items-center justify-center !rounded-2xl bg-bg/70 shadow-[0_10px_40px_-10px_rgba(250,204,21,0.6)]" style={{ animationDelay: d }} title={label}>
                <I className={`h-7 w-7 ${c}`} />
                <span className="sr-only">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

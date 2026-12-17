import { ArrowRight, MapPin, TrendingUp, Search, ShoppingCart } from 'lucide-react';
import Magnetic from './Magnetic';
import Typing from './Typing';
import { LinkedinIcon } from './Icons';
import { roles, site } from '@/lib/data';

const delay = (s: number) => ({ animationDelay: `${s}s` });

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div className="absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-brand-amber/20 blur-[120px]" aria-hidden />
      <div className="absolute -right-32 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-brand-orange/25 blur-[120px]" aria-hidden />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="glass inline-flex animate-fade-up items-center gap-2 px-4 py-1.5 text-xs text-slate-300" style={delay(0.7)}>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> Open to new Amazon projects
          </p>
          <h1 className="mt-6 animate-fade-up font-display text-4xl font-bold leading-[1.1] text-white sm:text-6xl" style={delay(0.8)}>
            Hi, I&apos;m <span className="gradient-text">{site.name}</span>
            <span className="mt-2 block min-h-[1.3em] text-2xl font-semibold text-slate-200 sm:text-4xl">
              <Typing words={roles} />
            </span>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-slate-400 sm:text-lg" style={delay(0.95)}>
            Product research, listing SEO and PPC strategy for brands that want to scale on Amazon. {site.years} years of FBA experience
            across multiple marketplaces, and a <strong className="text-slate-200">US marketplace brand owner</strong> myself.
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-4" style={delay(1.1)}>
            <Magnetic href="#services" className="btn-primary">See my services <ArrowRight size={16} /></Magnetic>
            <Magnetic href="#contact" className="btn-ghost">Work with me</Magnetic>
          </div>
          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-5 text-sm text-slate-400" style={delay(1.25)}>
            <span className="inline-flex items-center gap-1.5"><MapPin size={16} className="text-brand-amber" /> {site.location}</span>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-white"><LinkedinIcon className="h-5 w-5" /></a>
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className="relative mx-auto h-[400px] w-full max-w-[380px] animate-fade-up sm:h-[440px]" style={delay(1)} aria-hidden>
          <div className="absolute inset-0 animate-float">
            <div className="absolute inset-x-4 top-4 rounded-3xl border border-white/15 bg-gradient-to-b from-[#1a1208] to-[#0d0a05] p-5 shadow-[0_30px_80px_-20px_rgba(234,88,12,0.55)]">
              <div className="flex items-center justify-between text-xs text-slate-400"><span>Sales overview</span><span className="text-emerald-400">▲ growing</span></div>
              <div className="mt-4 flex h-32 items-end gap-2">
                {[30, 45, 38, 62, 55, 78, 70, 95].map((h, i) => (
                  <span key={i} className="w-full rounded-t-md bg-gradient-to-t from-brand-orange to-brand-amber" style={{ height: `${h}%` }} />
                ))}
              </div>
              {['Keyword rank #1', 'ACoS optimized', 'A+ Content live'].map((t) => (
                <div key={t} className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-xs text-slate-300">
                  {t}<span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-brand-amber to-brand-orange" />
                </div>
              ))}
            </div>
          </div>
          <div className="glass absolute -left-2 top-0 flex animate-float items-center gap-2 px-3 py-2 text-xs text-white [animation-delay:-2s] sm:-left-8"><Search size={14} className="text-brand-amber" /> Product research</div>
          <div className="glass absolute -right-2 top-1/2 flex animate-float items-center gap-2 px-3 py-2 text-xs text-white [animation-delay:-4s] sm:-right-6"><TrendingUp size={14} className="text-emerald-400" /> PPC</div>
          <div className="glass absolute bottom-4 left-0 flex animate-float items-center gap-2 px-3 py-2 text-xs text-white [animation-delay:-1s] sm:-left-6"><ShoppingCart size={14} className="text-brand-orange" /> FBA</div>
        </div>
      </div>
    </section>
  );
}

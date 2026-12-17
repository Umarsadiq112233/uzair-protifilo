import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import { ArrowRight, Download, MapPin, Briefcase, Smartphone } from 'lucide-react';
import Magnetic from './Magnetic';
import Typing from './Typing';
import Counter from './Counter';
import { AndroidIcon, AppleIcon, FlutterIcon } from './TechIcons';
import { roles, site } from '@/lib/data';

const delay = (s: number) => ({ animationDelay: `${s}s` });
const hasCv = fs.existsSync(path.join(process.cwd(), 'public', site.cvFile));

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div className="absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-brand-blue/20 blur-[120px]" aria-hidden />
      <div className="absolute -right-32 bottom-0 -z-10 h-[520px] w-[520px] rounded-full bg-brand-purple/30 blur-[130px]" aria-hidden />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display font-bold leading-[1.1] text-white">
            <span className="block overflow-hidden text-3xl sm:text-5xl">
              <span className="inline-block animate-word-in" style={delay(0.7)}>Hello, I&apos;m</span>
            </span>
            <span className="block overflow-hidden pb-2 text-5xl sm:text-7xl">
              <span className="inline-block animate-word-in" style={delay(0.85)}>Umar </span>{' '}
              <span className="gradient-text inline-block animate-word-in bg-[length:200%_auto] [animation:wordIn_.8s_cubic-bezier(.22,1,.36,1)_1s_both,gradientX_6s_ease_infinite]">Sadiq</span>
            </span>
            <span className="mt-2 block min-h-[1.3em] text-xl font-semibold text-slate-200 sm:text-3xl">
              <Typing words={roles} />
            </span>
          </h1>
          <p className="mt-5 max-w-lg animate-fade-up text-base leading-relaxed text-slate-400 sm:text-lg" style={delay(1.2)}>
            I build modern, high-performance mobile apps and web solutions that make an impact.
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-4" style={delay(1.35)}>
            <Magnetic href="#contact" className="btn-primary">Hire Me <ArrowRight size={16} /></Magnetic>
            {hasCv && <Magnetic href={`/${site.cvFile}`} className="btn-ghost"><Download size={16} /> Download CV</Magnetic>}
            {!hasCv && <Magnetic href="#projects" className="btn-ghost">View Projects</Magnetic>}
          </div>

          <dl className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-4 text-sm" style={delay(1.5)}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue"><Briefcase size={18} /></span>
              <div><dt className="font-display text-xl font-bold text-white"><Counter value={4} suffix="+" /></dt><dd className="text-xs text-slate-500">Years Experience</dd></div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple/15 text-brand-purple"><Smartphone size={18} /></span>
              <div><dt className="font-display text-xl font-bold text-white"><Counter value={1} /></dt><dd className="text-xs text-slate-500">Published App</dd></div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue"><MapPin size={18} /></span>
              <div><dt className="font-display text-base font-semibold text-white">Islamabad,</dt><dd className="text-xs text-slate-500">Pakistan</dd></div>
            </div>
          </dl>
        </div>

        {/* Portrait with rotating glow ring + floating platform chips */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] animate-fade-in [animation-delay:.6s]">
          <div className="absolute -inset-3 animate-spin-slow rounded-[3rem] bg-[conic-gradient(from_0deg,#4f8cff,#8b5cf6,transparent_40%,#4f8cff)] opacity-70 blur-xl" aria-hidden />
          <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-white/10 bg-surface">
            {/* Replace /avatar.svg with your photo: add public/avatar.jpg and change the src. */}
            <Image src="/avatar.svg" alt="Umar Sadiq, Flutter and mobile app developer" fill priority unoptimized sizes="400px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          </div>
          {[
            { I: FlutterIcon, c: 'text-sky-400', pos: '-right-3 top-10 sm:-right-8', d: '0s' },
            { I: AppleIcon, c: 'text-white', pos: '-right-3 top-1/2 -translate-y-1/2 sm:-right-8', d: '-2s' },
            { I: AndroidIcon, c: 'text-emerald-400', pos: '-right-3 bottom-12 sm:-right-8', d: '-4s' },
          ].map(({ I, c, pos, d }, i) => (
            <div key={i} className={`absolute ${pos}`}>
              <div className="glass animate-float flex h-14 w-14 items-center justify-center !rounded-2xl bg-bg/70 shadow-[0_10px_40px_-10px_rgba(99,102,241,0.7)]" style={{ animationDelay: d }}>
                <I className={`h-7 w-7 ${c}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

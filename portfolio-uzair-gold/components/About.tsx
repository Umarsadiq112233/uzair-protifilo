import Image from 'next/image';
import { ArrowRight, Check, Star } from 'lucide-react';
import Reveal, { Stagger, StaggerItem } from './Reveal';
import SectionHeading from './SectionHeading';
import Magnetic from './Magnetic';
import { photo } from '@/lib/photo';
import { aboutPoints, site } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal x={-40} y={0}>
          <div className="relative mx-auto aspect-[5/4] w-full max-w-md">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-brand-gold/50 to-brand-amber/50 opacity-60 blur-md" />
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-brand-gold/20 bg-gradient-to-b from-[#141a36] to-[#0b0f24]">
              <div className="absolute left-1/2 top-[8%] h-[84%] w-[64%] -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-gold/35 to-brand-amber/5" aria-hidden />
              <Image src={photo.src} alt="Portrait of Muhammad Uzair" fill unoptimized={photo.isPlaceholder} sizes="(min-width:1024px) 440px, 90vw" className="object-contain object-bottom" />
            </div>
            <div className="glass absolute -bottom-5 right-4 flex animate-float items-center gap-3 !rounded-2xl bg-bg/80 px-4 py-3 shadow-xl sm:-right-4">
              <Star className="fill-brand-gold text-brand-gold" size={22} />
              <div className="leading-tight"><p className="font-display text-xl font-bold text-white">{site.years}+</p><p className="text-[11px] text-slate-400">Years<br />Experience</p></div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading align="left" label="About" title="About Me" />
          <Reveal delay={0.15}>
            <p className="mt-6 leading-relaxed text-slate-400">
              I&apos;m {site.name}, an Amazon FBA specialist from {site.location}. For {site.years}+ years I&apos;ve been managing and scaling Amazon businesses
              across multiple marketplaces, from finding the right product to ranking, advertising and growing it. As a{' '}
              <strong className="text-slate-200">brand owner in the US marketplace</strong>, I know the seller side first-hand, and my Bachelor&apos;s in Computer
              Science helps me approach every decision with data.
            </p>
          </Reveal>
          <Stagger className="mt-6 space-y-3" delay={0.2}>
            {aboutPoints.map((p) => (
              <StaggerItem key={p} className="flex items-center gap-3 text-slate-200">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-brand-amber"><Check size={14} className="text-[#1a1203]" /></span>
                {p}
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.4} className="mt-8">
            <Magnetic href="#experience" className="btn-primary">Know More <ArrowRight size={16} /></Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

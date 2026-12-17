import Image from 'next/image';
import { ArrowRight, Check, Star } from 'lucide-react';
import Reveal, { Stagger, StaggerItem } from './Reveal';
import SectionHeading from './SectionHeading';
import Magnetic from './Magnetic';
import { site } from '@/lib/data';

const points = ['Clean & Maintainable Code', 'Modern UI/UX Design', 'Problem Solving Mindset', 'Always Learning'];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal x={-40} y={0}>
          <div className="relative mx-auto aspect-[5/4] w-full max-w-md">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-brand-blue/50 to-brand-purple/50 opacity-60 blur-md" />
            <Image src="/avatar.svg" alt="Portrait of Umar Sadiq" width={480} height={600} unoptimized className="relative h-full w-full rounded-3xl border border-line object-cover object-top" />
            <div className="glass absolute -bottom-5 right-4 flex animate-float items-center gap-3 !rounded-2xl bg-bg/80 px-4 py-3 shadow-xl sm:-right-4">
              <Star className="fill-amber-400 text-amber-400" size={22} />
              <div className="leading-tight"><p className="font-display text-xl font-bold text-white">{site.years}+</p><p className="text-[11px] text-slate-400">Years<br />Experience</p></div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading align="left" label="About" title="About Me" />
          <Reveal delay={0.15}>
            <p className="mt-6 leading-relaxed text-slate-400">
              I&apos;m {site.name}, a passionate Flutter &amp; Mobile App Developer based in {site.location}, with {site.years}+ years of experience building scalable and
              user-friendly applications. I love turning ideas into reality using Flutter, Dart, Firebase, Supabase, Node.js and Next.js, and I&apos;ve taken
              my own app, <strong className="text-slate-200">Bull Fitness</strong>, all the way to publication.
            </p>
          </Reveal>
          <Stagger className="mt-6 space-y-3" delay={0.2}>
            {points.map((p) => (
              <StaggerItem key={p} className="flex items-center gap-3 text-slate-200">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-purple"><Check size={14} className="text-white" /></span>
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

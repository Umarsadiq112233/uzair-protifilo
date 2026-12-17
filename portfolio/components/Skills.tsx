'use client';
import { m } from 'framer-motion';
import { Code2, Flame, Zap, Hexagon, Triangle, Webhook, Layers, Boxes, GitBranch } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { Stagger, StaggerItem } from './Reveal';
import { FlutterIcon } from './TechIcons';
import { skillTiles } from '@/lib/data';

const icons: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  flutter: FlutterIcon, code: Code2, flame: Flame, zap: Zap, hexagon: Hexagon, triangle: Triangle,
  webhook: Webhook, layers: Layers, boxes: Boxes, git: GitBranch,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading label="My Skills" title="Technical Skills" sub="I work with modern technologies to build amazing products." />

        <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.06}>
          {skillTiles.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <StaggerItem key={s.name}>
                <SpotlightCard className="group h-full p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:border-brand-purple/50 hover:shadow-[0_20px_50px_-25px_rgba(139,92,246,0.7)]">
                  <span
                    className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-110"
                    style={{ background: `${s.color}22`, color: s.color }}
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                  <p className="text-sm font-semibold text-white">{s.name}</p>
                  <p className="text-[11px] text-slate-500">{s.sub}</p>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} proficiency`}>
                    <m.div
                      className="h-full origin-left rounded-full bg-gradient-to-r from-brand-blue to-brand-purple"
                      style={{ width: `${s.level}%` }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.05 }}
                    />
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

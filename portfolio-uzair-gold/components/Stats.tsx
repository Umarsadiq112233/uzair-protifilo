import { GraduationCap, FolderCheck, Rocket, ThumbsUp } from 'lucide-react';
import Counter from './Counter';
import { Stagger, StaggerItem } from './Reveal';
import { stats } from '@/lib/data';
import { totalLaunches } from '@/lib/portfolio';

const icons = { students: GraduationCap, projects: FolderCheck, launched: Rocket, reviews: ThumbsUp } as const;

export default function Stats() {
  const launched = totalLaunches();
  return (
    <section aria-label="Achievements" className="py-10 sm:py-14">
      <div className="container-x">
        <Stagger className="grid grid-cols-2 gap-x-4 gap-y-10 rounded-3xl border border-line bg-[#111a2e] px-4 py-10 sm:px-8 lg:grid-cols-4" stagger={0.12}>
          {stats.map((s) => {
            const Icon = icons[s.key as keyof typeof icons];
            const value = s.key === 'launched' ? (launched > 0 ? launched : s.value) : s.value;
            return (
              <StaggerItem key={s.key} className="flex flex-col items-center text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/15 text-brand-gold"><Icon size={20} /></span>
                <p className="mt-4 font-display text-4xl font-bold text-brand-gold sm:text-5xl">
                  {value === null ? <span aria-label="Coming soon">—</span> : <Counter value={value} suffix={s.suffix ?? ''} />}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-300 sm:text-sm">{s.label}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

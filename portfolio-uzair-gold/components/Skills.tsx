'use client';
import Image from 'next/image';
import { m } from 'framer-motion';
import { FaAmazon } from 'react-icons/fa';
import { SiAlibabadotcom } from 'react-icons/si';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { Stagger, StaggerItem } from './Reveal';
import { skillTiles } from '@/lib/data';

const tile = 'flex h-[76px] w-[76px] items-center justify-center rounded-[1.4rem] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)]';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading label="My Skills" title="Technical Skills" sub="The Amazon skills I use to grow brands." />

        <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.06}>
          {skillTiles.map((s, i) => (
            <StaggerItem key={s.name}>
              <SpotlightCard className="group h-full bg-gradient-to-b from-white/[0.05] to-white/[0.01] px-5 pb-5 pt-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold/50 hover:shadow-[0_22px_50px_-24px_rgba(250,204,21,0.55)]">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110">
                  {s.image && <Image src={s.image} alt="" width={80} height={80} unoptimized className="h-20 w-20" />}
                  {s.brand === 'amazon' && <span className={`${tile} bg-gradient-to-b from-[#26262c] to-black`}><FaAmazon className="h-10 w-10 text-white" /></span>}
                  {s.brand === 'alibaba' && <span className={`${tile} bg-gradient-to-b from-[#26262c] to-black`}><SiAlibabadotcom className="h-11 w-11 text-[#ff6a00]" /></span>}
                </div>
                <p className="text-[15px] font-semibold text-white">{s.name}</p>
                <p className="text-xs text-slate-400">{s.sub}</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} proficiency`}>
                  <m.div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-brand-gold to-brand-amber"
                    style={{ width: `${s.level}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.05 }}
                  />
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

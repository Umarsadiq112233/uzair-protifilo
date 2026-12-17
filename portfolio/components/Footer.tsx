import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Logo from './Logo';
import Reveal from './Reveal';
import { navLinks, site } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line py-10">
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-brand-purple/25 blur-[90px]" aria-hidden />
      <Reveal>
        <div className="container-x flex flex-col items-center justify-between gap-7 lg:flex-row">
          <Logo tagline="Build. Innovate. Grow." />
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-brand-blue after:transition-all hover:text-white hover:after:w-full">{l.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass p-2.5 transition-all hover:-translate-y-1 hover:text-white"><GithubIcon className="h-4 w-4" /></a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="glass p-2.5 transition-all hover:-translate-y-1 hover:text-white"><LinkedinIcon className="h-4 w-4" /></a>
            <a href="#home" aria-label="Back to top" className="glass p-2.5 transition-all hover:-translate-y-1 hover:text-white"><ArrowUp size={16} /></a>
          </div>
        </div>
        <p className="container-x mt-8 text-center text-xs text-slate-500">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </Reveal>
    </footer>
  );
}

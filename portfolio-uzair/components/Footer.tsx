import { ArrowUp } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { navLinks, site } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold text-white">{site.name}<span className="gradient-text">.</span></p>
          <p className="mt-1 text-xs text-slate-500">&copy; {new Date().getFullYear()} {site.name}. {site.title}, {site.location}.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-slate-400">
          {navLinks.slice(1).map((l) => <a key={l.id} href={`#${l.id}`} className="transition-colors hover:text-white">{l.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="glass p-2.5 transition-colors hover:text-white"><LinkedinIcon className="h-4 w-4" /></a>
          <a href="#home" aria-label="Back to top" className="glass p-2.5 transition-colors hover:text-white"><ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

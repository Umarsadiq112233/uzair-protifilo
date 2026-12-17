'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { navLinks, site } from '@/lib/data';

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    navLinks.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`animate-slide-down fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" aria-label="Muhammad Uzair home"><Logo /></a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'page' : undefined}
                className={`relative px-3 py-2 text-sm transition-colors ${active === l.id ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <span className={`absolute inset-x-3.5 bottom-1 h-0.5 origin-left rounded bg-gradient-to-r from-brand-gold to-brand-amber transition-transform duration-300 ${active === l.id ? 'scale-x-100' : 'scale-x-0'}`} />
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn-primary hidden !px-5 !py-2 md:inline-flex">Hire Me <ArrowRight size={14} /></a>

        <button className="rounded-lg p-2 text-white md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <ul className="min-h-0 overflow-hidden">
          <div className="container-x flex flex-col gap-1 pb-5">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-3 ${active === l.id ? 'bg-white/10 text-white' : 'text-slate-400'}`}>
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 text-xs text-slate-500">{site.location}</li>
          </div>
        </ul>
      </div>
    </header>
  );
}

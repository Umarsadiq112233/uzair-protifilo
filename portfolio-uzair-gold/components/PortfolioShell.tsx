import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Logo from './Logo';

/** Header + wrapper for the portfolio sub-pages. */
export default function PortfolioShell({ back, children }: { back: { href: string; label: string }; children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/" aria-label="Uzair home"><Logo /></Link>
          <Link href={back.href} className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-brand-gold"><ArrowLeft size={16} /> {back.label}</Link>
        </div>
      </header>
      <main className="container-x py-12 sm:py-16">{children}</main>
    </>
  );
}

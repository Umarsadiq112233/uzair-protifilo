'use client';

/** Glass card with a soft spotlight that follows the pointer. */
export default function SpotlightCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return <div onPointerMove={onMove} className={`spot glass ${className}`}>{children}</div>;
}

/** "US" monogram + name, matching the design. */
export default function Logo({ tagline }: { tagline?: string }) {
  return (
    <span className="inline-flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4f8cff" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#logo-g)" />
        <text x="20" y="27" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="800" fill="#fff" textAnchor="middle" letterSpacing="-1">US</text>
      </svg>
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold text-white">Umar <span className="text-brand-blue">Sadiq</span></span>
        {tagline && <span className="block text-xs text-slate-500">{tagline}</span>}
      </span>
    </span>
  );
}

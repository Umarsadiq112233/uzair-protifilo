/* eslint-disable @next/next/no-img-element */
export default function Flag({ code, name, className = 'h-6 w-9' }: { code: string; name: string; className?: string }) {
  return <img src={`https://flagcdn.com/w80/${code}.png`} alt={`${name} flag`} width={36} height={24} loading="lazy" className={`${className} rounded-[4px] object-cover shadow ring-1 ring-white/20`} />;
}

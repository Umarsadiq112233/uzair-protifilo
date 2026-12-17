'use client';
import { useEffect, useState } from 'react';

/** Typing effect. The wrapper reserves the longest line's width/height so there is no layout shift. */
export default function Typing({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w = 0, i = 0, del = false;
    setText('');
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let wait = del ? 35 : 70;
      if (!del && i === word.length) { del = true; wait = 1600; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [words]);

  return (
    <span className="relative inline-block min-h-[1.3em] align-bottom" aria-label={words.join(', ')}>
      <span aria-hidden className="gradient-text">{text}</span>
      <span aria-hidden className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.12em] animate-blink bg-brand-purple" />
    </span>
  );
}

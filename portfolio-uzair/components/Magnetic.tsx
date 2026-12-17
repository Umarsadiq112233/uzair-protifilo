'use client';
import { useRef } from 'react';
import { m, useMotionValue, useSpring } from 'framer-motion';

type Props = {
  href?: string;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
};

/** Button/link that gently follows the cursor (pointer devices only). */
export default function Magnetic({ href, className, children, external, type = 'button', onClick, disabled, ariaLabel }: Props) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.3 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const reset = () => { x.set(0); y.set(0); };

  const common = { className, style: { x: sx, y: sy }, onPointerMove: move, onPointerLeave: reset, 'aria-label': ariaLabel };

  if (href) {
    return (
      <m.a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...common}>
        {children}
      </m.a>
    );
  }
  return (
    <m.button ref={ref as React.Ref<HTMLButtonElement>} type={type} onClick={onClick} disabled={disabled} {...common}>
      {children}
    </m.button>
  );
}

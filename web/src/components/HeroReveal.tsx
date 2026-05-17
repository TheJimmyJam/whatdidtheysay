'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function HeroReveal({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.h-kicker', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo('.h-title',  { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.3')
        .fromTo('.h-sub',    { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.5');
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <div className="h-kicker kicker mb-2 opacity-0">{kicker}</div>
      <h1 className="h-title font-serif text-[30px] sm:text-[36px] leading-[1.15] tracking-tightish m-0 opacity-0">
        {title}
      </h1>
      {subtitle && (
        <p className="h-sub mt-3 text-[15px] text-ink-soft opacity-0">{subtitle}</p>
      )}
    </div>
  );
}

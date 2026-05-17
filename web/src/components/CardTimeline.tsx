'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { TimelineItem } from '@/lib/types';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function formatDate(d: string) {
  return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

export function CardTimeline({ items }: { items: TimelineItem[] }) {
  const containerRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const itemEls = gsap.utils.toArray<HTMLLIElement>('.tl-item');
      itemEls.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -16 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, [items]);

  return (
    <ol ref={containerRef} className="relative list-none p-0 m-0">
      <span className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-rule" aria-hidden />
      {items.map((item) => {
        const isQuote = item.item_type === 'quote';
        const dot = isQuote ? 'border-signal' : 'border-consistent';
        const label = isQuote ? 'Said' : 'Did';
        const labelColor = isQuote ? 'text-signal' : 'text-consistent';
        const body = isQuote ? item.quote : item.action;
        if (!body) return null;
        const text = isQuote
          ? `“${(body as any).exact_quote}”`
          : (body as any).description || (body as any).title;
        const venue = isQuote ? (body as any).venue : (body as any).official_citation;
        const sourceUrl = (body as any).primary_source?.url;
        return (
          <li
            key={item.id}
            className={`tl-item relative pl-[30px] pb-5 text-[14px] opacity-0`}
          >
            <span
              className={`absolute left-[2px] top-[6px] w-3 h-3 rounded-full bg-card border-[2px] ${dot}`}
              aria-hidden
            />
            <span className="block font-mono text-[11px] tracking-[0.06em] uppercase text-mute mb-1">
              {formatDate(item.item_date)}{venue ? ` · ${venue}` : ''}
            </span>
            <div className="text-ink leading-relaxed">
              <span className={`font-semibold uppercase text-[10px] tracking-[0.1em] mr-2 ${labelColor}`}>
                {label}
              </span>
              {text}
              {sourceUrl && (
                <>
                  {' '}
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="src-link text-[12px]"
                  >
                    [source]
                  </a>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

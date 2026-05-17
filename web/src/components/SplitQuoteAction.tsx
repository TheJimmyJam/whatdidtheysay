'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { Quote, Action } from '@/lib/types';

function formatDate(d: string) {
  return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

export function SplitQuoteAction({
  quote,
  action,
}: {
  quote: Quote | null | undefined;
  action: Action | null | undefined;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.pane-said .quote-text', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8 })
        .fromTo('.pane-said .meta', { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.04 }, '-=0.4')
        .fromTo('.pane-did .quote-text', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
        .fromTo('.pane-did .meta', { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.04 }, '-=0.4');
    }, ref);
    return () => ctx.revert();
  }, [quote, action]);

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2">
      <section className="pane-said p-7 md:border-r border-rule border-b md:border-b-0">
        <h3 className="pane-h">What he said</h3>
        {quote ? (
          <>
            <p className="quote-text font-serif text-[20px] leading-[1.4] mb-3 opacity-0">
              <span className="text-mute">“</span>
              {quote.exact_quote}
              <span className="text-mute">”</span>
            </p>
            <div className="meta opacity-0 text-[13px] text-ink-soft mb-1">
              <span className="block text-[12px] text-mute uppercase tracking-[0.08em] mb-1">
                {formatDate(quote.date_spoken)} &middot; {quote.venue}
              </span>
              {quote.speaker_attribution}
            </div>
            <ul className="meta opacity-0 mt-4 pt-3 border-t border-dashed border-rule text-[13px] space-y-1.5">
              {quote.office_at_time && <li><span className="kicker inline-block w-24">Office held</span> {quote.office_at_time}</li>}
              {quote.primary_source && (
                <li>
                  <span className="kicker inline-block w-24">Source</span>{' '}
                  <a className="src-link" href={quote.primary_source.url} target="_blank" rel="noopener noreferrer">
                    {quote.primary_source.publisher} — {quote.primary_source.title}
                  </a>
                </li>
              )}
              {quote.human_verified && <li><span className="kicker inline-block w-24">Verified</span> Editor-reviewed ({quote.confidence} confidence)</li>}
            </ul>
          </>
        ) : (
          <p className="text-mute italic">No featured quote.</p>
        )}
      </section>

      <section className="pane-did p-7">
        <h3 className="pane-h">What he did (later)</h3>
        {action ? (
          <>
            <p className="quote-text font-serif text-[20px] leading-[1.4] mb-3 opacity-0">
              {action.description || action.title}
            </p>
            <div className="meta opacity-0 text-[13px] text-ink-soft mb-1">
              <span className="block text-[12px] text-mute uppercase tracking-[0.08em] mb-1">
                {formatDate(action.action_date)} &middot; {action.official_citation}
              </span>
              {action.title}
            </div>
            <ul className="meta opacity-0 mt-4 pt-3 border-t border-dashed border-rule text-[13px] space-y-1.5">
              <li><span className="kicker inline-block w-24">Action type</span> {action.action_type.replace(/_/g, ' ')}</li>
              {action.outcome_summary && <li><span className="kicker inline-block w-24">Outcome</span> {action.outcome_summary}</li>}
              {action.primary_source && (
                <li>
                  <span className="kicker inline-block w-24">Source</span>{' '}
                  <a className="src-link" href={action.primary_source.url} target="_blank" rel="noopener noreferrer">
                    {action.primary_source.publisher} — {action.primary_source.title}
                  </a>
                </li>
              )}
            </ul>
          </>
        ) : (
          <p className="text-mute italic">No featured action.</p>
        )}
      </section>
    </div>
  );
}

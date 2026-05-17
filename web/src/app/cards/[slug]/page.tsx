import { notFound } from 'next/navigation';
import { RatingPill } from '@/components/RatingPill';
import { SplitQuoteAction } from '@/components/SplitQuoteAction';
import { CardTimeline } from '@/components/CardTimeline';
import { HeroReveal } from '@/components/HeroReveal';
import {
  fetchCardBySlug,
  fetchPublishedCards,
  fetchTimelineForCard,
  fetchAllSourcesForCard,
} from '@/lib/data';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  const cards = await fetchPublishedCards();
  return cards.map((c) => ({ slug: c.slug }));
}

export default async function CardDetail({ params }: { params: { slug: string } }) {
  const card = await fetchCardBySlug(params.slug);
  if (!card) notFound();
  const [timeline, sources] = await Promise.all([
    fetchTimelineForCard(card.id),
    fetchAllSourcesForCard(card.id),
  ]);

  return (
    <div className="max-w-[880px] mx-auto px-7 pt-10 pb-20">
      <article className="bg-card border border-rule rounded overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]">

        <div className="p-7 border-b border-rule">
          <HeroReveal
            kicker={`Alignment Card #${String(card.card_number).padStart(3, '0')}`}
            title={card.title}
            subtitle={`Subject: ${card.politician?.display_name} · ${card.politician?.current_office} · Topic: ${card.topic}`}
          />
        </div>

        <div className="flex items-center gap-4 px-7 py-4 bg-[#f4f1ea] border-b border-rule text-[13px]">
          <RatingPill rating={card.rating} />
          {card.rating_summary && <span className="text-mute">{card.rating_summary}</span>}
        </div>

        <SplitQuoteAction quote={card.featured_quote} action={card.featured_action} />

        <section className="px-7 py-7 border-t border-rule bg-[#faf8f3]">
          <h2 className="font-serif text-[22px] m-0 mb-4">Full timeline</h2>
          <CardTimeline items={timeline} />
        </section>

        {card.editorial_analysis && (
          <section className="px-7 py-7 border-t border-rule">
            <h2 className="font-serif text-[22px] m-0 mb-3">Our reading</h2>
            {card.editorial_analysis.split('\n\n').map((p, i) => (
              <p key={i} className="text-[15px] leading-[1.65] mb-3 text-ink last:mb-0">
                {p}
              </p>
            ))}

            {card.caveats && (
              <div className="mt-5 p-4 pl-5 bg-[#f4f1ea] border-l-[3px] border-mixed text-[14px] text-ink-soft">
                <div className="kicker mb-1 text-ink">Caveats &amp; counter-arguments</div>
                {card.caveats}
              </div>
            )}
          </section>
        )}

        <section className="px-7 py-6 border-t border-rule bg-[#faf8f3]">
          <h2 className="kicker mb-3">Sources cited</h2>
          <ul className="text-[13px] divide-y divide-rule">
            {sources.map((s) => (
              <li key={s.id} className="py-2 grid grid-cols-[110px_1fr] gap-3 items-start">
                <span className="text-[10px] uppercase tracking-[0.1em] text-mute pt-0.5">
                  {s.source_type.replace(/_/g, ' ')} · {s.tier}
                </span>
                <a className="src-link" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.publisher ? `${s.publisher} — ` : ''}{s.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex gap-3 px-7 py-5 border-t border-rule bg-card flex-wrap">
          <button className="px-3.5 py-2 rounded-[3px] text-[13px] font-medium border border-ink bg-card hover:bg-ink hover:text-white transition-colors">
            Share this card
          </button>
          <button className="px-3.5 py-2 rounded-[3px] text-[13px] font-medium border border-rule text-ink-soft hover:border-ink hover:text-ink transition-colors">
            Challenge this match
          </button>
        </div>
      </article>

      <p className="mt-6 text-center text-[12px] text-mute italic">
        Card #{String(card.card_number).padStart(3, '0')} · Last reviewed: {card.published_at ? new Date(card.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'} · Editor: human-verified
      </p>
    </div>
  );
}

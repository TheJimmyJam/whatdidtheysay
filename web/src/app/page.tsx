import Link from 'next/link';
import { HeroReveal } from '@/components/HeroReveal';
import { RatingPill } from '@/components/RatingPill';
import { fetchPublishedCards } from '@/lib/data';

export const dynamic = 'force-static';

export default async function Home() {
  const cards = await fetchPublishedCards();

  return (
    <div className="max-w-[880px] mx-auto px-7 pt-12 pb-20">
      <HeroReveal
        kicker="Searchable accountability"
        title="What politicians said. What they did. Side by side."
        subtitle="Every claim source-clickable. Every card editorially reviewed."
      />

      <section className="mt-14">
        <h2 className="kicker mb-5">Recent alignment cards</h2>
        <ul className="space-y-4">
          {cards.map((c) => (
            <li key={c.id}>
              <Link
                href={`/cards/${c.slug}/`}
                className="block bg-card border border-rule rounded p-6 hover:border-ink transition-colors no-underline"
              >
                <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
                  <span className="kicker">
                    Card #{String(c.card_number).padStart(3, '0')} &middot; {c.politician?.display_name}
                  </span>
                  <RatingPill rating={c.rating} />
                </div>
                <h3 className="font-serif text-[22px] leading-[1.25] m-0 text-ink">{c.title}</h3>
                {c.rating_summary && (
                  <p className="mt-2 text-[14px] text-ink-soft">{c.rating_summary}</p>
                )}
                <div className="mt-3 text-[12px] text-mute">
                  Topic: {c.topic}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

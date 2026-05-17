import type { AlignmentRating } from '@/lib/types';

const META: Record<AlignmentRating, { label: string; color: string }> = {
  consistent:           { label: 'Consistent',            color: '#1f6f3c' },
  likely_consistent:    { label: 'Likely Consistent',     color: '#3d8554' },
  mixed:                { label: 'Mixed — Context-Dependent', color: '#b8860b' },
  likely_contradiction: { label: 'Likely Contradiction',  color: '#c4513c' },
  contradiction:        { label: 'Contradiction',         color: '#b3261e' },
  insufficient_evidence:{ label: 'Insufficient Evidence', color: '#6b6b6b' },
};

export function RatingPill({ rating }: { rating: AlignmentRating }) {
  const meta = META[rating];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.06em] bg-white"
      style={{ border: `1px solid ${meta.color}`, color: meta.color }}
    >
      <span
        className="w-2 h-2 rounded-full inline-block"
        style={{ background: meta.color }}
      />
      {meta.label}
    </span>
  );
}

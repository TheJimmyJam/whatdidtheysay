import { supabase } from './supabase';
import type { AlignmentCard, TimelineItem, Source } from './types';

export async function fetchPublishedCards(): Promise<AlignmentCard[]> {
  const { data, error } = await supabase
    .from('wdts_alignment_cards')
    .select(`
      id, card_number, politician_id, slug, title, topic, rating, rating_summary,
      editorial_analysis, caveats, status, published_at,
      politician:wdts_politicians!wdts_alignment_cards_politician_id_fkey(*),
      featured_quote:wdts_quotes!wdts_alignment_cards_featured_quote_id_fkey(*,
        primary_source:wdts_sources!wdts_quotes_primary_source_id_fkey(*)),
      featured_action:wdts_actions!wdts_alignment_cards_featured_action_id_fkey(*,
        primary_source:wdts_sources!wdts_actions_primary_source_id_fkey(*))
    `)
    .eq('status', 'published')
    .order('card_number');

  if (error) throw error;
  return (data || []) as unknown as AlignmentCard[];
}

export async function fetchCardBySlug(slug: string): Promise<AlignmentCard | null> {
  const { data, error } = await supabase
    .from('wdts_alignment_cards')
    .select(`
      id, card_number, politician_id, slug, title, topic, rating, rating_summary,
      editorial_analysis, caveats, status, published_at,
      politician:wdts_politicians!wdts_alignment_cards_politician_id_fkey(*),
      featured_quote:wdts_quotes!wdts_alignment_cards_featured_quote_id_fkey(*,
        primary_source:wdts_sources!wdts_quotes_primary_source_id_fkey(*)),
      featured_action:wdts_actions!wdts_alignment_cards_featured_action_id_fkey(*,
        primary_source:wdts_sources!wdts_actions_primary_source_id_fkey(*))
    `)
    .eq('slug', slug)
    .single();
  if (error) return null;
  return data as unknown as AlignmentCard;
}

export async function fetchTimelineForCard(cardId: string): Promise<TimelineItem[]> {
  const { data, error } = await supabase
    .from('wdts_card_timeline_items')
    .select(`
      id, card_id, item_type, quote_id, action_id, item_date, position, context_note,
      quote:wdts_quotes!wdts_card_timeline_items_quote_id_fkey(*,
        primary_source:wdts_sources!wdts_quotes_primary_source_id_fkey(*)),
      action:wdts_actions!wdts_card_timeline_items_action_id_fkey(*,
        primary_source:wdts_sources!wdts_actions_primary_source_id_fkey(*))
    `)
    .eq('card_id', cardId)
    .order('item_date');

  if (error) throw error;
  return (data || []) as unknown as TimelineItem[];
}

export async function fetchAllSourcesForCard(cardId: string): Promise<Source[]> {
  const timeline = await fetchTimelineForCard(cardId);
  const sourceMap = new Map<string, Source>();
  for (const item of timeline) {
    const src =
      (item.item_type === 'quote' && item.quote?.primary_source) ||
      (item.item_type === 'action' && item.action?.primary_source);
    if (src) sourceMap.set(src.id, src);
  }
  return Array.from(sourceMap.values()).sort((a, b) => a.tier.localeCompare(b.tier));
}

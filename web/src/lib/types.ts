export type Politician = {
  id: string;
  slug: string;
  full_name: string;
  display_name: string;
  party: string | null;
  current_office: string | null;
  office_history: any[];
  bio: string | null;
  photo_url: string | null;
  wikipedia_url: string | null;
};

export type Source = {
  id: string;
  url: string;
  title: string;
  publisher: string | null;
  source_type: string;
  tier: 'primary' | 'secondary' | 'tertiary';
};

export type Quote = {
  id: string;
  politician_id: string;
  exact_quote: string;
  speaker_attribution: string | null;
  date_spoken: string;
  venue: string | null;
  office_at_time: string | null;
  party_at_time: string | null;
  topic_tags: string[];
  policy_tags: string[];
  human_verified: boolean;
  confidence: 'high' | 'medium' | 'low';
  primary_source?: Source | null;
};

export type Action = {
  id: string;
  politician_id: string;
  action_type: string;
  title: string;
  description: string | null;
  action_date: string;
  official_citation: string | null;
  topic_tags: string[];
  policy_tags: string[];
  outcome_summary: string | null;
  primary_source?: Source | null;
};

export type AlignmentRating =
  | 'consistent'
  | 'likely_consistent'
  | 'mixed'
  | 'likely_contradiction'
  | 'contradiction'
  | 'insufficient_evidence';

export type AlignmentCard = {
  id: string;
  card_number: number;
  politician_id: string;
  slug: string;
  title: string;
  topic: string;
  rating: AlignmentRating;
  rating_summary: string | null;
  editorial_analysis: string | null;
  caveats: string | null;
  status: string;
  published_at: string | null;
  politician?: Politician;
  featured_quote?: Quote | null;
  featured_action?: Action | null;
};

export type TimelineItem = {
  id: string;
  card_id: string;
  item_type: 'quote' | 'action';
  quote_id: string | null;
  action_id: string | null;
  item_date: string;
  position: number;
  context_note: string | null;
  quote?: Quote | null;
  action?: Action | null;
};

-- =====================================================================
-- What Did They Say? — Initial schema migration
-- All tables prefixed with wdts_ to share the CannonCodeConnect database.
-- =====================================================================

-- ---------- Politicians ----------
create table if not exists public.wdts_politicians (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  full_name       text not null,
  display_name    text not null,
  party           text,
  current_office  text,
  office_history  jsonb default '[]'::jsonb,
  bio             text,
  photo_url       text,
  wikipedia_url   text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists wdts_politicians_party_idx on public.wdts_politicians (party);

-- ---------- Sources (normalized citations) ----------
create table if not exists public.wdts_sources (
  id            uuid primary key default gen_random_uuid(),
  url           text unique not null,
  title         text not null,
  publisher     text,
  source_type   text not null check (source_type in (
                  'federal_register','white_house','congressional_record',
                  'govinfo','wire_news','newspaper','tv_news','fact_check',
                  'court_filing','campaign_site','social_media','video','other'
                )),
  tier          text not null default 'primary' check (tier in ('primary','secondary','tertiary')),
  date_accessed date,
  archive_url   text,
  created_at    timestamptz not null default now()
);

create index if not exists wdts_sources_type_idx on public.wdts_sources (source_type);

-- ---------- Quotes ----------
create table if not exists public.wdts_quotes (
  id                   uuid primary key default gen_random_uuid(),
  politician_id        uuid not null references public.wdts_politicians(id) on delete cascade,
  exact_quote          text not null,
  speaker_attribution  text,
  date_spoken          date not null,
  venue                text,
  office_at_time       text,
  party_at_time        text,
  primary_source_id    uuid references public.wdts_sources(id),
  video_url            text,
  timestamp_start      text,
  transcript_excerpt   text,
  context_before       text,
  context_after        text,
  topic_tags           text[] default '{}',
  policy_tags          text[] default '{}',
  human_verified       boolean not null default false,
  confidence           text not null default 'medium' check (confidence in ('high','medium','low')),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

create index if not exists wdts_quotes_politician_idx on public.wdts_quotes (politician_id);
create index if not exists wdts_quotes_date_idx       on public.wdts_quotes (date_spoken);
create index if not exists wdts_quotes_topic_idx      on public.wdts_quotes using gin (topic_tags);

-- ---------- Actions ----------
create table if not exists public.wdts_actions (
  id                  uuid primary key default gen_random_uuid(),
  politician_id       uuid not null references public.wdts_politicians(id) on delete cascade,
  action_type         text not null check (action_type in (
                        'executive_order','vote','signed_legislation','statement',
                        'nomination','proclamation','memorandum','public_action','other'
                      )),
  title               text not null,
  description         text,
  action_date         date not null,
  official_citation   text,
  primary_source_id   uuid references public.wdts_sources(id),
  topic_tags          text[] default '{}',
  policy_tags         text[] default '{}',
  outcome_summary     text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists wdts_actions_politician_idx on public.wdts_actions (politician_id);
create index if not exists wdts_actions_date_idx       on public.wdts_actions (action_date);
create index if not exists wdts_actions_topic_idx      on public.wdts_actions using gin (topic_tags);

-- ---------- Alignment cards (the editorial product) ----------
create table if not exists public.wdts_alignment_cards (
  id                  uuid primary key default gen_random_uuid(),
  card_number         int unique not null,
  politician_id       uuid not null references public.wdts_politicians(id) on delete cascade,
  slug                text unique not null,
  title               text not null,
  topic               text not null,
  rating              text not null check (rating in (
                        'consistent','likely_consistent','mixed',
                        'likely_contradiction','contradiction','insufficient_evidence'
                      )),
  rating_summary      text,
  featured_quote_id   uuid references public.wdts_quotes(id),
  featured_action_id  uuid references public.wdts_actions(id),
  editorial_analysis  text,
  caveats             text,
  status              text not null default 'draft' check (status in ('draft','review','published','retracted')),
  published_at        timestamptz,
  editor_notes        text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists wdts_cards_politician_idx on public.wdts_alignment_cards (politician_id);
create index if not exists wdts_cards_status_idx     on public.wdts_alignment_cards (status);

-- ---------- Card timeline items (ordered narrative) ----------
create table if not exists public.wdts_card_timeline_items (
  id            uuid primary key default gen_random_uuid(),
  card_id       uuid not null references public.wdts_alignment_cards(id) on delete cascade,
  item_type     text not null check (item_type in ('quote','action')),
  quote_id      uuid references public.wdts_quotes(id),
  action_id     uuid references public.wdts_actions(id),
  item_date     date not null,
  position      int not null,
  context_note  text,
  created_at    timestamptz not null default now(),
  check (
    (item_type = 'quote' and quote_id is not null and action_id is null) or
    (item_type = 'action' and action_id is not null and quote_id is null)
  )
);

create index if not exists wdts_timeline_card_idx on public.wdts_card_timeline_items (card_id, position);

-- ---------- Updated-at triggers ----------
create or replace function public.wdts_set_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

do $$
declare t text;
begin
  for t in select unnest(array['wdts_politicians','wdts_quotes','wdts_actions','wdts_alignment_cards']) loop
    execute format(
      'drop trigger if exists set_updated_at on public.%I; create trigger set_updated_at before update on public.%I for each row execute function public.wdts_set_updated_at();',
      t, t
    );
  end loop;
end$$;

-- ---------- Row Level Security (public read, service-role write) ----------
alter table public.wdts_politicians         enable row level security;
alter table public.wdts_sources             enable row level security;
alter table public.wdts_quotes              enable row level security;
alter table public.wdts_actions             enable row level security;
alter table public.wdts_alignment_cards     enable row level security;
alter table public.wdts_card_timeline_items enable row level security;

do $$
declare t text;
begin
  for t in select unnest(array[
    'wdts_politicians','wdts_sources','wdts_quotes',
    'wdts_actions','wdts_alignment_cards','wdts_card_timeline_items'
  ]) loop
    execute format('drop policy if exists "public read" on public.%I;', t);
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (true);', t);
  end loop;
end$$;

-- Published-only filter for alignment cards consumed by anon
drop policy if exists "public read" on public.wdts_alignment_cards;
create policy "public read published" on public.wdts_alignment_cards
  for select to anon using (status = 'published');
create policy "auth read all" on public.wdts_alignment_cards
  for select to authenticated using (true);

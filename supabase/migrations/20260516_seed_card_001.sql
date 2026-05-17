-- =====================================================================
-- Seed: Card #001 — Trump on TikTok
-- =====================================================================

-- ---------- Politician ----------
insert into public.wdts_politicians (slug, full_name, display_name, party, current_office, office_history, bio, wikipedia_url)
values (
  'donald-j-trump',
  'Donald John Trump',
  'Donald J. Trump',
  'Republican',
  'President of the United States (2nd term)',
  '[
    {"office":"President of the United States","party":"Republican","start":"2017-01-20","end":"2021-01-20"},
    {"office":"President of the United States","party":"Republican","start":"2025-01-20","end":null}
  ]'::jsonb,
  'Donald J. Trump is the 45th and 47th President of the United States. This profile aggregates his public statements and official actions across both terms.',
  'https://en.wikipedia.org/wiki/Donald_Trump'
)
on conflict (slug) do update set updated_at = now()
returning id;

-- ---------- Sources ----------
insert into public.wdts_sources (url, title, publisher, source_type, tier) values
  ('https://www.cnbc.com/2020/07/31/trump-says-he-will-ban-tiktok-through-executive-action-as-soon-as-saturday.html',
   'Trump says he will ban TikTok through executive action as soon as Saturday', 'CNBC', 'wire_news', 'secondary'),
  ('https://www.washingtonpost.com/technology/2020/07/31/tiktok-trump-divestiture/',
   'Trump says he plans to bar TikTok from operating in the U.S.', 'The Washington Post', 'newspaper', 'secondary'),
  ('https://www.nbcnews.com/politics/donald-trump/trump-may-force-tiktok-sell-its-u-s-operations-n1235525',
   'Trump says he is banning TikTok in the U.S.', 'NBC News', 'wire_news', 'secondary'),
  ('https://www.federalregister.gov/documents/2020/08/11/2020-17699/addressing-the-threat-posed-by-tiktok-and-taking-additional-steps-to-address-the-national-emergency',
   'Executive Order 13942: Addressing the Threat Posed by TikTok', 'Federal Register', 'federal_register', 'primary'),
  ('https://www.politifact.com/factchecks/2025/jan/16/donald-trump/flip-flop-trump-now-opposes-a-tiktok-ban-in-2020-h/',
   'Flip-flop: Trump now opposes a TikTok ban; in 2020 he wanted one', 'PolitiFact', 'fact_check', 'secondary'),
  ('https://www.federalregister.gov/documents/full_text/html/2025/01/30/2025-02087.html',
   'Executive Order 14166: Application of PAFACAA to TikTok (full text)', 'Federal Register', 'federal_register', 'primary'),
  ('https://www.whitehouse.gov/presidential-actions/2025/01/application-of-protecting-americans-from-foreign-adversary-controlled-applications-act-to-tiktok/',
   'Application of PAFACAA to TikTok', 'The White House', 'white_house', 'primary'),
  ('https://www.federalregister.gov/documents/2025/04/09/2025-06162/extending-the-tiktok-enforcement-delay',
   'Executive Order 14258: Extending the TikTok Enforcement Delay', 'Federal Register', 'federal_register', 'primary'),
  ('https://www.federalregister.gov/documents/2025/09/23/2025-18482/further-extending-the-tiktok-enforcement-delay',
   'Executive Order 14350: Further Extending the TikTok Enforcement Delay', 'Federal Register', 'federal_register', 'primary'),
  ('https://www.federalregister.gov/documents/2025/09/30/2025-19139/saving-tiktok-while-protecting-national-security',
   'Executive Order 14352: Saving TikTok While Protecting National Security', 'Federal Register', 'federal_register', 'primary'),
  ('https://www.whitehouse.gov/presidential-actions/2025/09/saving-tiktok-while-protecting-national-security/',
   'Saving TikTok While Protecting National Security (WH text)', 'The White House', 'white_house', 'primary'),
  ('https://www.cnn.com/2025/12/18/tech/tiktok-signs-us-sale-deal',
   'TikTok signs U.S. sale deal', 'CNN', 'wire_news', 'secondary'),
  ('https://www.axios.com/2026/01/23/tiktok-deal-trump-app-ban',
   'TikTok deal finalized before app ban kicks in', 'Axios', 'wire_news', 'secondary')
on conflict (url) do nothing;

-- ---------- Quotes ----------
with p as (select id from public.wdts_politicians where slug = 'donald-j-trump')
insert into public.wdts_quotes (
  politician_id, exact_quote, speaker_attribution, date_spoken, venue,
  office_at_time, party_at_time, primary_source_id, topic_tags, policy_tags,
  human_verified, confidence
) values
  ((select id from p),
   'As far as TikTok is concerned, we''re banning them from the United States.',
   'Donald J. Trump, to reporters',
   '2020-07-31', 'Aboard Air Force One',
   'President (1st term)', 'Republican',
   (select id from public.wdts_sources where url = 'https://www.cnbc.com/2020/07/31/trump-says-he-will-ban-tiktok-through-executive-action-as-soon-as-saturday.html'),
   array['tiktok','china','national-security','technology'],
   array['data-privacy','foreign-adversary-applications'],
   true, 'high'),

  ((select id from p),
   'For all of those who want to save TikTok in America, vote Trump.',
   'Donald J. Trump, Truth Social video',
   '2024-09-01', 'Truth Social',
   'Former President / Candidate', 'Republican',
   (select id from public.wdts_sources where url = 'https://www.politifact.com/factchecks/2025/jan/16/donald-trump/flip-flop-trump-now-opposes-a-tiktok-ban-in-2020-h/'),
   array['tiktok','campaign-2024'],
   array['foreign-adversary-applications'],
   true, 'high'),

  ((select id from p),
   'I have a warm spot in my heart for TikTok.',
   'Donald J. Trump, press conference',
   '2024-12-16', 'Mar-a-Lago press conference',
   'President-elect', 'Republican',
   (select id from public.wdts_sources where url = 'https://www.politifact.com/factchecks/2025/jan/16/donald-trump/flip-flop-trump-now-opposes-a-tiktok-ban-in-2020-h/'),
   array['tiktok'],
   array['foreign-adversary-applications'],
   true, 'high')
on conflict do nothing;

-- ---------- Actions ----------
with p as (select id from public.wdts_politicians where slug = 'donald-j-trump')
insert into public.wdts_actions (
  politician_id, action_type, title, description, action_date,
  official_citation, primary_source_id, topic_tags, policy_tags, outcome_summary
) values
  ((select id from p), 'executive_order',
   'EO 13942 — Addressing the Threat Posed by TikTok',
   'Declared TikTok a national security threat. Directed the Commerce Department to prohibit transactions with ByteDance, citing "credible evidence" the company could allow China to "build dossiers of personal information for blackmail."',
   '2020-08-06',
   'EO 13942',
   (select id from public.wdts_sources where url = 'https://www.federalregister.gov/documents/2020/08/11/2020-17699/addressing-the-threat-posed-by-tiktok-and-taking-additional-steps-to-address-the-national-emergency'),
   array['tiktok','china','national-security'],
   array['foreign-adversary-applications','executive-action'],
   'Blocked by courts on First Amendment / due process grounds; never enforced.'),

  ((select id from p), 'executive_order',
   'EO 14166 — Application of PAFACAA to TikTok',
   'Directed the Attorney General not to enforce the Protecting Americans from Foreign Adversary Controlled Applications Act against TikTok for 75 days. PAFACAA had taken effect January 19, 2025.',
   '2025-01-20',
   'EO 14166',
   (select id from public.wdts_sources where url = 'https://www.federalregister.gov/documents/full_text/html/2025/01/30/2025-02087.html'),
   array['tiktok','china','national-security'],
   array['foreign-adversary-applications','executive-action'],
   'TikTok continued operating in the U.S. despite the divest-or-ban law being in effect.'),

  ((select id from p), 'executive_order',
   'EO 14258 — Extending the TikTok Enforcement Delay',
   'Extended the non-enforcement period an additional 75 days, through June 19, 2025.',
   '2025-04-04',
   'EO 14258',
   (select id from public.wdts_sources where url = 'https://www.federalregister.gov/documents/2025/04/09/2025-06162/extending-the-tiktok-enforcement-delay'),
   array['tiktok'],
   array['foreign-adversary-applications','executive-action'],
   'Continued non-enforcement.'),

  ((select id from p), 'executive_order',
   'EO 14310 — Further Extending the TikTok Enforcement Delay',
   'Further extended the non-enforcement period through September 17, 2025.',
   '2025-06-19',
   'EO 14310',
   null,
   array['tiktok'],
   array['foreign-adversary-applications','executive-action'],
   'Continued non-enforcement.'),

  ((select id from p), 'executive_order',
   'EO 14350 — Further Extending the TikTok Enforcement Delay',
   'Further extended the non-enforcement period through December 16, 2025.',
   '2025-09-16',
   'EO 14350',
   (select id from public.wdts_sources where url = 'https://www.federalregister.gov/documents/2025/09/23/2025-18482/further-extending-the-tiktok-enforcement-delay'),
   array['tiktok'],
   array['foreign-adversary-applications','executive-action'],
   'Continued non-enforcement.'),

  ((select id from p), 'executive_order',
   'EO 14352 — Saving TikTok While Protecting National Security',
   'Approved a divestiture framework: TikTok USDS Joint Venture LLC, with ByteDance retaining under 20% and Oracle as security partner controlling the algorithm and U.S. user data.',
   '2025-09-25',
   'EO 14352',
   (select id from public.wdts_sources where url = 'https://www.federalregister.gov/documents/2025/09/30/2025-19139/saving-tiktok-while-protecting-national-security'),
   array['tiktok','china','national-security'],
   array['foreign-adversary-applications','executive-action'],
   'Framework triggered the negotiated divestiture closed in January 2026.'),

  ((select id from p), 'public_action',
   'ByteDance signs U.S. divestiture deal',
   'ByteDance formally signed the framework approved in EO 14352. Oracle, Silver Lake, and MGX agreed to take collective ~45% ownership of the new U.S. entity.',
   '2025-12-18',
   'Deal close (CNN)',
   (select id from public.wdts_sources where url = 'https://www.cnn.com/2025/12/18/tech/tiktok-signs-us-sale-deal'),
   array['tiktok','china'],
   array['foreign-adversary-applications'],
   'Algorithm placed under U.S. control via Oracle; ByteDance retains under 20%.'),

  ((select id from p), 'public_action',
   'TikTok USDS Joint Venture LLC established',
   'New U.S. entity formally launched. Algorithm to be retrained on U.S. user data; data stored in a trusted-cloud environment run by Oracle.',
   '2026-01-22',
   'JV established (Axios)',
   (select id from public.wdts_sources where url = 'https://www.axios.com/2026/01/23/tiktok-deal-trump-app-ban'),
   array['tiktok','china'],
   array['foreign-adversary-applications'],
   'End-state outcome: Chinese ownership reduced; U.S.-controlled algorithm.')
on conflict do nothing;

-- ---------- Alignment Card #001 ----------
with p as (select id from public.wdts_politicians where slug = 'donald-j-trump')
insert into public.wdts_alignment_cards (
  card_number, politician_id, slug, title, topic, rating, rating_summary,
  featured_quote_id, featured_action_id,
  editorial_analysis, caveats, status, published_at
) values (
  1,
  (select id from p),
  'trump-tiktok',
  'Trump said TikTok had to be banned. Then he saved it.',
  'TikTok / ByteDance divestiture',
  'mixed',
  'The end-state outcome partially aligns with the 2020 demand; the stated rationale for the reversal does not.',
  (select id from public.wdts_quotes where exact_quote = 'As far as TikTok is concerned, we''re banning them from the United States.'),
  (select id from public.wdts_actions where official_citation = 'EO 14166'),
  E'In 2020, President Trump described TikTok''s Chinese ownership as an urgent national security threat that required immediate action — a divestiture in 90 days or an outright ban. The premise of that position was that continued Chinese-controlled operation of TikTok in the United States was unacceptable on its face.\n\nIn 2024, candidate Trump publicly reversed. His stated rationale was not that the underlying security assessment had changed, but that banning TikTok would benefit Facebook, a company he holds politically responsible for his 2020 election loss. On Inauguration Day 2025, he signed an executive order directing the Department of Justice not to enforce the bipartisan divest-or-ban law that had just taken effect. That delay was extended four times across 2025.\n\nThe end state — a divestiture in which ByteDance retains less than 20% of the U.S. entity and Oracle controls the algorithm and U.S. user data — is, in substance, close to what 2020-Trump demanded. The 2025 outcome is not a wholesale abandonment of the 2020 security position.\n\nBut the path matters. For roughly twelve months in 2025, the same Chinese-owned TikTok that 2020-Trump called an urgent threat continued to operate in the United States under presidential non-enforcement. The reversal was justified publicly in terms of political calculation regarding a rival platform, not in terms of changed security analysis. Both things are documented and traceable to primary sources. A careful reader can hold them at the same time.',
  E'Trump and his allies can credibly argue that (a) the 2025 deal achieves the 2020 goal — Chinese divestiture — through negotiation rather than a court-blocked ban; (b) the 90-day timeline in 2020 was always aspirational and the courts in fact stopped enforcement at that time; and (c) tolerating the app during deal negotiation is materially different from tolerating it indefinitely. None of these arguments resolve the contradiction between the 2020 framing (the threat is urgent, the app must be banned) and the 2024 campaign framing (save TikTok), but they are relevant context.',
  'published',
  now()
)
on conflict (card_number) do nothing;

-- ---------- Timeline items ----------
with c as (select id from public.wdts_alignment_cards where card_number = 1)
insert into public.wdts_card_timeline_items (card_id, item_type, quote_id, action_id, item_date, position)
select (select id from c), 'quote',  q.id, null, q.date_spoken, row_number() over (order by q.date_spoken) + 100
from public.wdts_quotes q
where q.exact_quote in (
  'As far as TikTok is concerned, we''re banning them from the United States.',
  'For all of those who want to save TikTok in America, vote Trump.',
  'I have a warm spot in my heart for TikTok.'
);

with c as (select id from public.wdts_alignment_cards where card_number = 1)
insert into public.wdts_card_timeline_items (card_id, item_type, quote_id, action_id, item_date, position)
select (select id from c), 'action', null, a.id, a.action_date, row_number() over (order by a.action_date) + 200
from public.wdts_actions a
where a.official_citation in ('EO 13942','EO 14166','EO 14258','EO 14310','EO 14350','EO 14352','Deal close (CNN)','JV established (Axios)');

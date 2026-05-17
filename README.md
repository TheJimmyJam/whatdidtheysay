# What Did They Say?

> Public Words. Public Records. Searchable Accountability.

A searchable archive of what American politicians said, what they did, and how those align — sourced from primary records (Federal Register, White House, congressional record, contemporaneous wire reporting).

## What this is

For each politician, the platform answers a single question:

> **Here is what they said, here is the verified source, here is the relevant later action, and here is how closely those two appear to align.**

Every claim on the site is source-clickable. Every alignment card is human-reviewed. Ratings include `consistent`, `likely_consistent`, `mixed`, `likely_contradiction`, `contradiction`, and `insufficient_evidence` — the last is a feature, not a bug.

## Stack

- **Frontend:** Next.js 14 (App Router) + Tailwind + GSAP, statically exported
- **Database:** Supabase Postgres (shared with CannonCodeConnect; WDTS tables prefixed `wdts_`)
- **Hosting:** Netlify (build from `web/` directory)
- **Source verification:** every quote/action references a `wdts_sources` record with `tier` (primary/secondary/tertiary)

## Repo layout

```
WDTS/
  web/                          Next.js app
    src/app/                    Pages
    src/components/             UI components (GSAP-driven)
    src/lib/                    Supabase client, data fetchers, types
  supabase/migrations/          Schema + seed SQL
  alignment-card-tiktok.html    Static HTML mockup of Card #001 (design source)
  netlify.toml                  Build config
```

## Local dev

```
cd web
npm install
cp .env.example .env.local   # fill in NEXT_PUBLIC_SUPABASE_* keys
npm run dev
```

## Editorial standard

A quote must be tied to a timestamped video, transcript excerpt, or primary-source document. Paraphrases are not quotes. The "What he said" pane must be verbatim. Every alignment card must include a `caveats` block stating the strongest argument the subject's defenders could make — if we can't articulate one, we don't publish.

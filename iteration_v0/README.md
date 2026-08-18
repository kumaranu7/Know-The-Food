# Know The Food MVP

Know The Food is a buildless Cloudflare Worker for searching and comparing 1,000 packaged-food SKUs across 20 categories in India.

## What is implemented

- stable 1–5 **KTF Scores** (Know The Food Scores)
- sourced nutrition panels with pack and barcode provenance
- honest source states: brand sourced, community sourced, partial, conflict, or pending
- higher-rated alternatives from the same category
- Trustified public batch pass/fail reports kept separate from the KTF Score
- Cloudflare D1 tables for products, nutrition, external assessments, and correction reports
- embedded fallback data so the site still works without D1

The scoring methodology remains a prototype. Sourced values do not imply that the model has been medically or scientifically validated.

## Run and verify

~~~bash
npm test
npx wrangler dev
~~~

The production build is written to dist/, with the Worker at dist/server/index.js, the Sites manifest at dist/.openai/hosting.json, and D1 migrations at dist/.openai/drizzle/.

## Deploy to the existing Cloudflare Worker

The Wrangler configuration targets foodrating-non-fssai, preserving the current public workers.dev address.

~~~bash
npx wrangler login
npx wrangler deploy
npx wrangler d1 migrations apply DB --remote
~~~

Wrangler 4.45 or newer can provision the DB binding automatically on first deployment. If the Worker already has a D1 database, copy its binding configuration from the Cloudflare dashboard into wrangler.jsonc before deploying.

## Data model

The D1 migration creates products, nutrition_facts, external_assessments, correction_reports, and app_meta.

The Worker seeds curated source-linked records on first hosted API use. The rest of the catalogue remains explicitly labelled as a stable prototype estimate until its current pack label is sourced.

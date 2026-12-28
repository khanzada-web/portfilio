# Project notes

## Commands
- Dev: `npm run dev`
- Build (also runs TypeScript check): `npm run build`
- Lint: `npm run lint`

## CRM integration
- Contact leads: `POST /api/contact` forwards to `$CRM_API_URL` with `Bearer $CRM_API_KEY` (server key, never `NEXT_PUBLIC_`).
- Newsletter: `app/api/subscribe/route.ts` sends `{ email, siteKey, source, page }` to `$CRM_NEWSLETTER_API_URL`. `siteKey` is `$CRM_NEWSLETTER_API_KEY` (`sub_…` key) and must be in the JSON body: the CRM ignores an `Authorization` header there and answers 400 without `siteKey`.
- Webhooks: `app/api/crm/route.ts` verifies `X-CRM-Signature` (HMAC-SHA256 of `<timestamp>.<rawBody>`) using `$CRM_WEBHOOK_SECRET`, rejects >5 min old deliveries, dedupes on `X-CRM-Event-Id`. Set the secret after adding the endpoint in the CRM.
- Visitor tracking: gated on `NEXT_PUBLIC_CRM_TRACKING_SRC`/`NEXT_PUBLIC_CRM_TRACKING_KEY` in `app/layout.tsx`; renders nothing until both are set (key must be generated in the CRM first).

## Analytics
- Send events with `trackEvent` from `app/lib/analytics.ts`; GTM container `GTM-NDPD5PTZ` maps them to GA4. Never include a name, email or message.
- The GTM custom tracker reads the texts "Message Received" and "Something went wrong" and the contact form's field names. Keep them, or change the container too.

## Gotchas
- Stop `npm run dev` before running `npm install` / `npm i`. Installing while the dev server runs leaves `node_modules` half-updated (e.g. `Cannot find module '../lib/verify-typescript-setup'`, wrong Next version in the banner).
- `experimental.optimizeCss` in `next.config.ts` requires the `critters` dev dependency.
- Blog posts in `app/blog/content/*.ts` export `content` as a template literal. Inside it, escape backticks as `` \` ``, `${` as `\${`, and a literal backslash as `\\` (e.g. shell line continuations in code samples). One malformed post breaks `/blog`, `/feed.xml` and the whole build.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

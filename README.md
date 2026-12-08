# JK Advisory

Website for JK Advisory, an agri-biologicals consultancy in Coimbatore. No individual is named on the public site: experience and credentials are presented as the team's. The public copy is driven by `content/claims.ts`. Claims marked `confirm` are not rendered.

## Develop

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` before launch and fill only values the owner has confirmed: site URL, contact email, WhatsApp business number, booking link, GA4 id, Turnstile keys, and a verified Resend sender.

## Checks

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

After a production build, this must print nothing:

```bash
grep -ri placeholder .next out || true
```

## Deploy on Cloudflare Workers

The site runs on Cloudflare Workers through `@opennextjs/cloudflare` (`wrangler.jsonc`, `open-next.config.ts`). Pages are prerendered and served from static assets; `/api/contact`, `/api/careers`, `/api/lead-magnet` and `/og` run per request.

```bash
npm run cf:preview   # build and run in the local Workers runtime
npm run cf:deploy    # build and deploy (needs wrangler login or CLOUDFLARE_API_TOKEN)
```

Workers Builds (Cloudflare dashboard, Workers & Pages, Create, Import a repository):

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npm ci && npm run lint && npm run typecheck && npm test && npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Build variables (read at build time) | `NEXT_PUBLIC_SITE_URL` (the final `https://` domain, no trailing slash), `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_E164`, `NEXT_PUBLIC_CALENDLY_URL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_GA4_ID` and `NEXT_PUBLIC_MAP_EMBED_URL` only once confirmed |
| Worker secrets (runtime) | `RESEND_API_KEY`, `RESEND_FROM`, `TURNSTILE_SECRET_KEY`, `CONTACT_TO_EMAIL` (enquiry inbox, kept off the public site), `CAREERS_TO_EMAIL` (optional). Store `RESEND_FROM` and the inbox addresses as secrets too: plain-text dashboard variables are removed by `wrangler deploy` |

`NEXT_PUBLIC_SITE_URL` must be set before the first production build: canonicals, the sitemap, robots and structured data are built from it and fall back to `http://localhost:3000`.

Live setup (7 Dec 2026): Worker `jk-advisory` in the SPL Cloudflare account, built by Workers Builds from `main` with `NEXT_PUBLIC_SITE_URL=https://jkadvisory.co.in`; custom domain `jkadvisory.co.in`; `www` redirects to the apex with a zone Redirect Rule; Always Use HTTPS, SSL Full (strict), minimum TLS 1.2, DNSSEC on. SPF `-all` and DMARC `reject` stay until a mail sender is added. Temporary address: `jk-advisory.spl-account.workers.dev`. Forms: Turnstile widget "JK Advisory" (site key in the build variable `NEXT_PUBLIC_TURNSTILE_SITE_KEY`); Resend sends from `noreply@jkadvisory.co.in` (DKIM `resend._domainkey`, return path `send.`); enquiries go to the inbox in the `CONTACT_TO_EMAIL` secret. `RESEND_API_KEY` must be a Worker secret, not a build variable: the forms read it at run time.

Custom domain: add the domain to Cloudflare as a zone, point the registrar's nameservers at Cloudflare, then add the apex and `www` under the Worker's Settings, Domains & Routes (or uncomment `routes` in `wrangler.jsonc`). Redirect `www` to the apex with a Redirect Rule so there is one canonical host.

Set `TURNSTILE_SECRET_KEY` before the forms go live. Without it the forms skip the spam check, and the contact form's acknowledgement email can then be sent to any address a bot enters.

## Quarterly regulatory review

Review regulatory pages on the first Monday of each quarter. Update `site.lastReviewedRegulatory` only after the primary sources (PIB, agriwelfare.gov.in, ppqs.gov.in, caa.gov.in, egazette.gov.in) have been re-read. The draft Pesticides Management Bill, 2025 must stay labelled as proposed until it is enacted.

## Before launch

Done (7 Dec 2026): domain `jkadvisory.co.in`, enquiry inbox (private), Resend sender, Turnstile spam check.

Still to confirm: brand lockup, legal name, WhatsApp, public contact email (if any), booking link, headshot, real DOIs, the RNAi metric, the NABL wording, any employer names, and fee anchors. Do not invent them in code.

Off-site, not in this repo: Google Business Profile as a service-area business in Coimbatore, Search Console, Bing Webmaster, and GA4 key events for `form_submit`, `whatsapp_click` and `booking_open`.

## Stack

Next.js App Router, TypeScript, Tailwind CSS v4, Radix accordion, Motion-ready layout, MDX insights, Resend, Cloudflare Turnstile.

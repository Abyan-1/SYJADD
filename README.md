# SYJADD — Official Website

> **Clean water. Healthy lives. Help when it matters most.**

Source code for the official website of **SYJADD** (*Synergie des Jeunes Action pour un Développement Durable*), a registered nonprofit organization from Togo promoting **youth development** through **education, health awareness, civic engagement and environmental protection**.

🌐 Live site: **https://syjadd.com/**

---

## Table of contents

- [About the organization](#about-the-organization)
- [Changes from the original PRD](#changes-from-the-original-prd)
- [Tech stack](#tech-stack)
- [Sitemap](#sitemap)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Database (Supabase)](#database-supabase)
- [Content management (Decap CMS)](#content-management-decap-cms)
- [Deployment (Vercel)](#deployment-vercel)
- [Domain setup (Hostinger → Vercel)](#domain-setup-hostinger--vercel)
- [Security: keeping secrets out of GitHub](#security-keeping-secrets-out-of-github)
- [Before launch: content still needed](#before-launch-content-still-needed)
- [Design system](#design-system)
- [Quality standards](#quality-standards)
- [Troubleshooting](#troubleshooting)

---

## About the organization

| | |
| --- | --- |
| **Name** | SYJADD — Synergie des Jeunes Action pour un Développement Durable |
| **Type** | Nonprofit organization (NGO) |
| **Country** | Togo |
| **Address** | Boulevard du 13 Janvier, Quartier Tokoin, Lomé, Togo |
| **Registry ID** | 0137/MATDCL-SG-DLPAP-DOCA |
| **Focus** | Youth development |
| **Areas of work** | Education · Health & hygiene · Youth & civic engagement · Environment |
| **Recent activities** | School supply kits for hundreds of students in rural villages (e.g. Kadjanga, Assima); awareness campaigns on hygiene, sanitation and sustainable development |
| **Website** | https://syjadd.com/ |

Primary language: **English**. French (`/fr/`) is planned for phase 2.

---

## Changes from the original PRD

The PRD (`PRD — Website SYJADD (syjadd.org).pdf`) is kept as the original reference. These decisions replace parts of it:

| Area | PRD | Now |
| --- | --- | --- |
| Domain | `syjadd.org` at Spaceship | **`syjadd.com` bought at Hostinger** |
| Email | Spacemail | **`info@syjadd.com`** (set in `src/data/settings.json`) |
| DNS | Moved to Cloudflare | **Stays at Hostinger**. Only 2 records are added for Vercel; Vercel nameservers are **not** used |
| Hosting | Cloudflare Pages | **Vercel** (auto-deploy from GitHub, automatic HTTPS) |
| Forms | Formspree + Turnstile | **Own API routes on Vercel** + honeypot and timing spam checks |
| Database | None in phase 1 | **Supabase (PostgreSQL)** from the start, for form submissions |
| Analytics | Cloudflare Web Analytics | **Vercel Web Analytics** (cookieless, so no cookie banner needed) |
| Photos | Google Stitch mock-up photos | Brand-colored placeholder illustrations until real photos arrive (the Stitch photo links expired) |
| Focus | Emergency relief, clean water, WASH | **Youth development: education, health & hygiene, civic engagement, environment** (Nov 2026). Old program URLs redirect to the new pages (`vercel.json`) |

Not changed: sitemap, page content, design system, accessibility and performance targets.

---

## Tech stack

| Layer | Tool | Notes |
| --- | --- | --- |
| UI design | Google Stitch → `syjadd_homepage.html` | Design tokens in `syjadd_design_system.md` |
| Framework | [Astro 5](https://astro.build/) | Pages are static (fast on slow connections); only `/api/*` runs on the server |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) | Same class names as the Stitch export |
| Hosting | **Vercel** | Static pages on the CDN + serverless functions for `/api/*` |
| Database | **Supabase** (PostgreSQL) | Contact, volunteer, partner, newsletter and donation pledges |
| CMS | [Decap CMS](https://decapcms.org/) at `/admin` | Content is Markdown/JSON in this repo |
| Domain & DNS | **Hostinger** | `syjadd.com` |
| Donations | Hosted checkout (Donorbox / Stripe Payment Link) + bank transfer + mobile money | Card data never touches this site |
| Maps | Leaflet + OpenStreetMap | `/where-we-work` |
| Analytics | Vercel Web Analytics | Enable in Vercel → Analytics |

---

## Sitemap

```
https://syjadd.com/
├── /                              Home
├── /about                         Mission, vision, values, story, partners, transparency
├── /programs
│   ├── /programs/education
│   ├── /programs/health-hygiene
│   ├── /programs/youth-civic-engagement
│   └── /programs/environment
├── /where-we-work                 Map (Lomé office + confirmed locations) and activity list
├── /get-involved                  Tabs: Volunteer · Partner · Fundraise
│   ├── /get-involved/volunteer
│   └── /get-involved/partner
├── /donate                        One-time/monthly, amounts, card/PayPal/bank/mobile money
├── /news                          Category filter, featured article
│   └── /news/[slug]               Share buttons, related stories
├── /contact                       Form, map, emergency notice
├── /privacy-policy  /terms  /safeguarding-policy
├── /thank-you                     Form result page when JavaScript is off
└── /admin                         Decap CMS (staff only)
```

---

## Getting started

Requirements: **Node.js 20+**, npm, Git.

```bash
npm install          # also installs the secret-scanning git hook
cp .env.example .env # then fill in the values (see below)
npm run dev          # http://localhost:4321
```

| Command | Action |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build (`dist/` and `.vercel/output/`) |
| `npm run preview` | Preview the production build |
| `npm run check` | TypeScript and Astro checks |
| `npm run check:secrets` | Scan every tracked file for leaked secrets |

### Environment variables

| Variable | Secret? | What it is |
| --- | --- | --- |
| `PUBLIC_SITE_URL` | No | `https://syjadd.com`. The only place the domain is set |
| `SUPABASE_URL` | No | Supabase → Project Settings → API → Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | **YES** | Supabase → Project Settings → API → `service_role` key |
| `PUBLIC_DONATION_URL` | No | Donorbox / Stripe Payment Link checkout URL (leave empty until ready) |
| `OAUTH_GITHUB_CLIENT_ID` | No | GitHub OAuth app for Decap CMS login |
| `OAUTH_GITHUB_CLIENT_SECRET` | **YES** | GitHub OAuth app secret |
| `PUBLIC_CMS_REPO` | No | `github-account/repo-name` of this site |

Variables starting with `PUBLIC_` are visible in the browser and must never hold secrets.

---

## Project structure

```
├── db/schema.sql              Database tables, Row Level Security, retention helper
├── public/
│   ├── admin/index.html       Decap CMS app
│   ├── images/placeholders/   Temporary illustrations (replace with real photos)
│   └── images/uploads/        Photos uploaded through the CMS
├── scripts/                   Secret scanner + git hook installer
├── src/
│   ├── components/            Header, Footer, Field, ImpactStats, NewsCard, TogoMap…
│   ├── content/news/          News articles (Markdown)
│   ├── content/programs/      The 4 program pages (Markdown)
│   ├── data/settings.json     Contact info, impact numbers, emergency banner, donation details
│   ├── data/projects.json     Map pins
│   ├── data/team.json         Partners and timeline (About page)
│   ├── layouts/               BaseLayout (SEO, JSON-LD), LegalLayout
│   ├── lib/                   db.ts (server only), forms.ts, site.ts, images.ts
│   ├── pages/                 Routes
│   │   ├── api/               contact, volunteer, partner, newsletter, pledge, oauth/*
│   │   └── admin/config.yml.ts  Decap config, generated with the current domain
│   └── styles/global.css      Design system components (buttons, cards, form fields)
├── astro.config.mjs           Domain (SITE_URL), Vercel adapter
├── tailwind.config.mjs        Design tokens
└── vercel.json                www → apex redirect, security headers
```

---

## Database (Supabase)

### What is stored where

| Data | Stored in | Managed by |
| --- | --- | --- |
| Contact messages | Supabase `contact_messages` | Program team |
| Volunteer applications (status: new → interview → accepted/declined) | Supabase `volunteers` | Volunteer coordinator |
| Partnership enquiries | Supabase `partner_requests` | Director |
| Newsletter subscribers | Supabase `newsletter_subscribers` | Communications |
| Bank transfer / mobile money pledges (with reference `SYJ-XXXXXX`) | Supabase `donation_pledges` | Finance |
| Card / PayPal donations | The payment provider | Finance |
| News, programs, map pins, settings | Markdown/JSON in this repo | Staff via `/admin` |

### Setup (once)

1. Create a free project at [supabase.com](https://supabase.com) (region: Europe West is closest to Togo).
2. **SQL Editor → New query** → paste all of `db/schema.sql` → **Run**.
3. If the database was created before November 2026, also run `db/migrations/002_new_programs.sql` (new program list for donation pledges).
4. **Project Settings → API**: copy the Project URL and the `service_role` key into Vercel environment variables (and your local `.env`).
5. Staff view and update submissions in **Table Editor**. Invite staff under **Project Settings → Team**.

### How it is protected

- Row Level Security is on for every table with **no public policies**: the public `anon` key can neither read nor write.
- Only the server-side API routes write, using the service role key, which is **never** sent to the browser.
- Every form validates input on the server, requires consent and has spam traps.
- `purge_inactive_personal_data(24)` deletes old declined/closed records (PRD §11 personal data rule). Schedule it in Supabase → Database → Cron.

---

## Content management (Decap CMS)

Staff edit the site at **https://syjadd.com/admin**:

- **News**: add emergency updates (target: within 48 hours) and stories
- **Programs**: edit text, numbers and gallery
- **Site data → Settings**: emergency banner on/off, contact details, impact numbers, bank and mobile money details
- **Site data → Map projects**: add or edit map pins
- **Site data → Partners & timeline**: partner logos and the "Our story" timeline

Each save is a commit to GitHub and Vercel redeploys in about a minute.

**One-time setup:** GitHub → Settings → Developer settings → **OAuth Apps → New**. Homepage URL `https://syjadd.com`, callback URL `https://syjadd.com/api/oauth/callback`. Put the Client ID and secret in Vercel env vars, and set `PUBLIC_CMS_REPO`. Staff need write access to the GitHub repo.

---

## Deployment (Vercel)

1. Push this repository to GitHub (private repo recommended).
2. [vercel.com](https://vercel.com) → **Add New → Project** → import the repo. Framework preset **Astro** is detected automatically.
3. **Settings → Environment Variables**: add every variable from the table above (Production and Preview).
4. Deploy. Every push to `main` deploys automatically; pull requests get preview URLs.
5. **Analytics → Enable** Web Analytics.
6. Add the domain (next section).

---

## Domain setup (Hostinger → Vercel)

`syjadd.com` stays at Hostinger, and its **nameservers stay at Hostinger**. We do **not** switch to Vercel nameservers. You only add two DNS records, so any Hostinger email you set up later keeps working.

1. **Vercel → Project → Settings → Domains**: add `syjadd.com`, then add `www.syjadd.com` and set it to **redirect to `syjadd.com`** (301).
   Vercel then shows the exact DNS values to use. Copy them from that screen. They are usually:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

2. **Hostinger hPanel → Domains → syjadd.com → DNS / Nameservers → DNS records**:
   - Delete any existing **A** record for `@` and **CNAME** for `www` (they point to the Hostinger parking page).
   - Add the two records above (TTL default).
   - Do **not** touch MX/TXT records if you use Hostinger Email.
3. Wait until Vercel shows both domains as **Valid** (minutes, up to 24 h). Vercel issues the HTTPS certificate automatically.
4. Check: `http://syjadd.com`, `https://www.syjadd.com` and `https://syjadd.com/about` all end on `https://syjadd.com/...` with a padlock.
5. Submit `https://syjadd.com/sitemap-index.xml` to Google Search Console.

**Changing the domain later:** set `PUBLIC_SITE_URL` in Vercel and update `vercel.json` (www redirect) and the emails in `src/data/settings.json`.

---

## Security: keeping secrets out of GitHub

Never put these in the repository: `.env`, Supabase service role key, GitHub OAuth secret, payment provider keys, private keys, database exports (they contain personal data of donors and volunteers).

Protections in place:

- **`.gitignore`** blocks `.env*` (except `.env.example`), key/certificate files, credential JSON files, `.vercel/`, database dumps and CSV exports.
- **Pre-commit hook** (installed by `npm install`): `scripts/check-secrets.mjs` blocks a commit if a staged file looks like a secret (Supabase/JWT keys, GitHub tokens, Stripe live keys, private keys, filled-in `*_SECRET=` lines).
- **`npm run check:secrets`** scans every tracked file at any time.
- Real secret values live **only** in your local `.env` and in **Vercel → Environment Variables**.

If a secret was ever pushed: **rotate it immediately** (Supabase → API → reset service role key; GitHub → OAuth app → new secret), then update Vercel. Deleting the commit is not enough.

---

## Before launch: content still needed

Placeholders are clearly labelled on the site. Fill these in via `/admin` or `src/data/*.json`:

- [ ] Full name of SYJADD (if an acronym), year founded
- [x] Registry ID in Togo: `0137/MATDCL-SG-DLPAP-DOCA`
- [ ] Phone / WhatsApp, social media links
- [x] Contact email: `info@syjadd.com`
- [ ] **Verified impact numbers**, then set `impact.verified` to `true`
- [ ] Real field photos with consent (replace `placeholder:*`), hero photo, real story/testimony
- [ ] Partners and timeline (`src/data/team.json`)
- [ ] Real project locations for the map (`src/data/projects.json`)
- [ ] Bank details and mobile money numbers; card checkout URL (`PUBLIC_DONATION_URL`)
- [ ] Annual report PDF
- [ ] Legal review of privacy policy, terms and safeguarding policy
- [ ] Replace the 3 sample news articles

---

## Design system

Defined in `syjadd_design_system.md` and implemented in `tailwind.config.mjs` + `src/styles/global.css`.

| Role | Name | HEX | Use |
| --- | --- | --- | --- |
| Cream | Sandstone Cream | `#F7F1E3` | Page background |
| Cream | Linen | `#FBF8F1` | Cards, forms |
| Green | Forest Green | `#2F6B4F` | Brand, links, icons, secondary buttons |
| Green | Deep Canopy | `#1F4A37` | Footer, headings |
| Green | Sage Mist | `#CFE0C8` | Alternating sections |
| Gray | Charcoal Bark | `#2E2F2C` | Body text |
| Gray | Stone Gray | `#5F5E57` | Secondary text |
| Gray | Pebble | `#D9D5CA` | Borders |
| Accent | Lagoon Teal | `#256D7E` | Water elements |
| Accent | Terracotta Clay | `#A9552A` | **Donate** buttons only |
| Accent | Harvest Sun | `#E3AC45` | Impact numbers |
| Accent | Fresh Leaf | `#7FA65A` | Decoration (not text) |
| Status | Ember Red | `#A63D32` | Emergency banner and notices |

Typography: **Fraunces** (headings) and **Inter** (body, 16–18 px). Pill buttons, 16 px card radius, soft shadows, thin line icons. 60-30-10 colour ratio.

UX details: sticky header with Donate always visible, sticky bottom Donate bar on mobile, skip link, visible focus rings, 44 px minimum touch targets, keyboard-accessible tabs, inline form errors, forms that also work without JavaScript, `prefers-reduced-motion` support.

---

## Quality standards

- [ ] Lighthouse mobile ≥ 90 on Home, Programs, Donate
- [ ] WCAG 2.1 AA (contrast, keyboard, labels, alt text, 44 px targets)
- [ ] LCP < 2.5 s on 4G; Home < 1.5 MB
- [x] Unique title + meta description per page, Open Graph, schema.org `NGO`
- [x] `sitemap-index.xml`, `robots.txt`
- [x] HTTPS + HSTS + security headers (`vercel.json`)
- [ ] All forms tested end to end in production (check rows appear in Supabase)
- [ ] Donation flow tested (test mode, then live)

---

## Troubleshooting

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Forms say "Something went wrong" | Supabase env vars missing or wrong | Check `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel, then redeploy |
| Form error `relation … does not exist` (Vercel logs) | Schema not created | Run `db/schema.sql` in Supabase SQL Editor |
| Domain "Invalid configuration" in Vercel | DNS not updated yet, or old A record still there | Re-check the 2 records in Hostinger; delete the old parking A record |
| `/admin` login popup fails | OAuth app callback URL wrong | Must be exactly `https://syjadd.com/api/oauth/callback` |
| Commit blocked "Possible secrets found" | A secret is in a staged file | Move it to `.env` / Vercel env vars |

---

## Contact

**SYJADD** · Boulevard du 13 Janvier, Quartier Tokoin, Lomé, Togo · https://syjadd.com/

## License

Code: MIT License. Content, photos and logo © SYJADD. All rights reserved.

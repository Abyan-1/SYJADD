# SYJADD — Official Website

> **Clean water. Healthy lives. Help when it matters most.**

Source code for the official website of **SYJADD**, a nonprofit organization from Togo working in **health and clean water**, with a focus on **emergency relief** and **water, sanitation & hygiene (WASH)**.

🌐 Live site: **https://syjadd.org/**

---

## Table of contents

- [About the organization](#about-the-organization)
- [Project goals](#project-goals)
- [Tech stack](#tech-stack)
- [Sitemap](#sitemap)
- [Design system](#design-system)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Data & database](#data--database)
- [Content management](#content-management)
- [Domain, email & DNS setup (Spaceship + Spacemail + Cloudflare)](#domain-email--dns-setup-spaceship--spacemail--cloudflare)
- [Deployment (Cloudflare Pages)](#deployment-cloudflare-pages)
- [Quality standards](#quality-standards)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [Contact](#contact)
- [License](#license)

---

## About the organization

| | |
| --- | --- |
| **Name** | SYJADD |
| **Type** | Nonprofit organization (NGO) |
| **Country** | Togo |
| **Address** | Boulevard du 13 Janvier, Quartier Tokoin, Lomé, Togo |
| **Focus** | Health and clean water |
| **Areas of work** | Emergency relief · Clean water · Sanitation & hygiene (WASH) · Community health |
| **Website** | https://syjadd.org/ |

---

## Project goals

- Present SYJADD's mission, programs and impact clearly to international donors, partners and communities.
- Turn visitors into **donors**, **volunteers** and **partners**.
- Publish emergency updates within 48 hours of a crisis.
- Be fast and usable on mobile phones with slow connections (mobile-first).
- Meet **WCAG 2.1 AA** accessibility and score **≥ 90** on Lighthouse (mobile).

Primary language: **English**. French (`/fr/`) is planned for phase 2.

---

## Tech stack

| Layer | Tool | Notes |
| --- | --- | --- |
| UI design | [Google Stitch](https://stitch.withgoogle.com/) → Figma / HTML export | |
| Framework | [Astro](https://astro.build/) (static output) | |
| Styling | [Tailwind CSS](https://tailwindcss.com/) | |
| CMS | [Decap CMS](https://decapcms.org/) | Git-based, content lives in this repo |
| Domain registrar | **Spaceship** | `syjadd.org` |
| Email | **Spacemail** | `@syjadd.org` mailboxes |
| DNS + CDN | **Cloudflare** (Free plan) | Nameservers set at Spaceship |
| Hosting | **Cloudflare Pages** | Auto-deploy from GitHub, automatic HTTPS |
| Forms | [Formspree](https://formspree.io/) + Cloudflare Turnstile | |
| Database | **None in phase 1** — Cloudflare D1 or Supabase in phase 2 | See [Data & database](#data--database) |
| Donations | Stripe / PayPal / Donorbox + West African mobile money | |
| Newsletter | Brevo or Mailchimp | |
| Maps | Leaflet + OpenStreetMap | |
| Analytics | Cloudflare Web Analytics | |

---

## Sitemap

```
https://syjadd.org/
├── /                              Home
├── /about                         Mission, vision, values, story, team, transparency
├── /programs
│   ├── /programs/emergency-relief
│   ├── /programs/clean-water
│   ├── /programs/sanitation-hygiene
│   └── /programs/community-health
├── /where-we-work                 Interactive map of projects in Togo
├── /get-involved
│   ├── /donate
│   ├── /get-involved/volunteer
│   └── /get-involved/partner
├── /news
│   └── /news/[slug]
├── /contact
├── /privacy-policy
├── /terms
├── /safeguarding-policy
└── /admin                         Decap CMS (staff only)
```

---

## Design system

Dominant colors are **Cream**, **Green** and **Gray**, supported by earthy accents inspired by water, clay, sun and new leaves — warm, harmonious and never dull. All text combinations meet WCAG AA contrast (≥ 4.5:1).

### Color palette

| Role | Name | HEX | Use |
| --- | --- | --- | --- |
| Cream | Sandstone Cream | `#F7F1E3` | Main page background |
| Cream | Linen | `#FBF8F1` | Cards, forms |
| Green | Forest Green | `#2F6B4F` | Brand, links, icons, secondary buttons |
| Green | Deep Canopy | `#1F4A37` | Footer, large headings |
| Green | Sage Mist | `#CFE0C8` | Alternating section backgrounds |
| Gray | Charcoal Bark | `#2E2F2C` | Body text |
| Gray | Stone Gray | `#5F5E57` | Secondary text |
| Gray | Pebble | `#D9D5CA` | Borders, dividers |
| Accent | Lagoon Teal | `#256D7E` | Water-related elements |
| Accent | Terracotta Clay | `#A9552A` | **Donate** button (primary CTA) |
| Accent | Harvest Sun | `#E3AC45` | Impact numbers, highlights |
| Accent | Fresh Leaf | `#7FA65A` | Decorative growth details (not for text) |
| Status | Ember Red | `#A63D32` | Emergency banner only |

Usage ratio (60-30-10): **60%** cream · **30%** green + gray · **10%** accents.

### Tailwind config

```js
// tailwind.config.mjs
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream:    { DEFAULT: '#F7F1E3', light: '#FBF8F1' },
        forest:   { DEFAULT: '#2F6B4F', deep: '#1F4A37', sage: '#CFE0C8' },
        stone:    { ink: '#2E2F2C', DEFAULT: '#5F5E57', pebble: '#D9D5CA' },
        lagoon:   '#256D7E',
        clay:     '#A9552A',
        sun:      '#E3AC45',
        leaf:     '#7FA65A',
        emergency:'#A63D32',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '16px' },
    },
  },
  plugins: [],
};
```

### Typography

- Headings: **Fraunces** (or DM Serif Display)
- Body & UI: **Inter**, 16–18 px, line-height 1.6
- Scale (desktop / mobile): H1 48/40 · H2 36/30 · H3 24/22 · Body 18/16 · Caption 14

---

## Getting started

### Requirements

- Node.js 20 LTS or newer
- npm (or pnpm)
- Git and a GitHub account

### Install and run locally

```bash
git clone https://github.com/<your-account>/syjadd-website.git
cd syjadd-website
npm install
npm run dev
```

Open http://localhost:4321 in your browser.

### Useful scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production site into `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check code style |

### Environment variables

Copy `.env.example` to `.env` for local work. In production, set the same values in **Cloudflare Pages → Settings → Environment variables**.

```bash
PUBLIC_SITE_URL=https://syjadd.org
PUBLIC_FORMSPREE_CONTACT_ID=        # e.g. xyzabcd
PUBLIC_FORMSPREE_VOLUNTEER_ID=
PUBLIC_FORMSPREE_PARTNER_ID=
PUBLIC_TURNSTILE_SITE_KEY=
PUBLIC_DONATION_URL=                # Stripe / Donorbox checkout link
PUBLIC_CF_ANALYTICS_TOKEN=
CONTACT_EMAIL=info@syjadd.org
```

Never commit `.env` to Git.

---

## Project structure

```
syjadd-website/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── _headers             # Security headers for Cloudflare Pages
│   ├── images/              # Optimized photos (WebP/AVIF)
│   └── admin/
│       ├── index.html       # Decap CMS app
│       └── config.yml       # Decap CMS collections
├── src/
│   ├── components/          # Header, Footer, Hero, ProgramCard, ImpactStats, DonateBox, Map...
│   ├── layouts/             # BaseLayout.astro
│   ├── content/
│   │   ├── programs/        # Program pages (Markdown)
│   │   ├── news/            # News articles (Markdown)
│   │   ├── projects/        # Project locations for the map (JSON)
│   │   └── settings.json    # Impact numbers, contact info, emergency banner
│   ├── pages/               # Routes (index, about, programs, donate, contact...)
│   └── styles/global.css
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── README.md
```

---

## Data & database

**Phase 1 uses no database.** Each kind of data lives in the service best suited to it, so the site stays static, free to host, fast and secure.

| Data | Stored in | Managed by |
| --- | --- | --- |
| News, programs, pages | Markdown files in this repo (`src/content/`) | Staff via Decap CMS |
| Map project locations | JSON files in this repo (`src/content/projects/`) | Staff via Decap CMS |
| Impact numbers, emergency banner, contact info | `src/content/settings.json` | Staff via Decap CMS |
| Contact / volunteer / partner form submissions | Formspree (dashboard + forwarded to Spacemail) | Program team |
| Donors & transactions | Stripe / PayPal / Donorbox | Finance |
| Newsletter subscribers | Brevo / Mailchimp | Communications |
| Visitor statistics | Cloudflare Web Analytics | Admin |

Because content is in Git, every change has full version history and can be rolled back.

Example map project entry (`src/content/projects/lome-borehole-01.json`):

```json
{
  "name": "Community borehole — Lomé",
  "program": "water",
  "region": "Maritime",
  "latitude": 6.1375,
  "longitude": 1.2123,
  "status": "ongoing"
}
```

### Phase 2: adding a database

Add a database only when SYJADD needs one of these: tracking volunteer applications by status, user logins, or custom donation reports.

| Option | Use when | Why |
| --- | --- | --- |
| **Cloudflare D1** (SQLite) + Pages Functions | Simple storage (volunteer forms, projects) | Same platform as hosting, free tier, no extra server |
| **Supabase** (PostgreSQL) | Logins, user roles, admin dashboard, API | Built-in auth, Row Level Security |

Starter schema (Cloudflare D1 / SQLite):

```sql
CREATE TABLE volunteers (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name     TEXT NOT NULL,
  email         TEXT NOT NULL,
  country       TEXT,
  skills        TEXT,
  availability  TEXT,
  status        TEXT NOT NULL DEFAULT 'new', -- new | interview | accepted | declined
  consent_given INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE partner_requests (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  organization TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email        TEXT NOT NULL,
  type         TEXT, -- corporate | ngo | institutional
  message      TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE projects (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  program    TEXT NOT NULL, -- emergency | water | sanitation | health
  region     TEXT NOT NULL, -- Maritime | Plateaux | Centrale | Kara | Savanes
  latitude   REAL NOT NULL,
  longitude  REAL NOT NULL,
  status     TEXT NOT NULL DEFAULT 'ongoing',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

Setting up D1 (phase 2):

```bash
npx wrangler d1 create syjadd-db
npx wrangler d1 execute syjadd-db --remote --file=./db/schema.sql
```

Then bind the database to the Pages project in **Cloudflare Pages → Settings → Bindings → D1 database** (binding name `DB`) and read/write it from `functions/` endpoints.

**Personal data rules:** collect only what is needed, ask for consent on every form, never store payment card data, and delete inactive applicant data after the retention period SYJADD sets.

---

## Content management

Staff update the site at **https://syjadd.org/admin** (Decap CMS):

- **News** — add emergency updates and stories
- **Programs** — edit program descriptions and impact numbers
- **Projects** — add map pins (location, program, status)
- **Settings** — toggle the emergency banner, update contact info

Decap CMS needs a GitHub login. On Cloudflare Pages, use a small OAuth proxy (for example a Cloudflare Worker based on `decap-cms-oauth`) and set `base_url` in `public/admin/config.yml`.

Content guidelines:

- Write in clear, simple English.
- Use real photos from the field, taken with consent; show people with dignity.
- Every image needs descriptive **alt text**.
- Impact numbers must come from verified SYJADD data.

---

## Domain, email & DNS setup (Spaceship + Spacemail + Cloudflare)

`syjadd.org` stays registered at **Spaceship** and email stays on **Spacemail**. Only DNS management moves to **Cloudflare**, so the website can be hosted on Cloudflare Pages.

> ⚠️ **Order matters:** copy the Spacemail email records into Cloudflare **before** changing nameservers, or `@syjadd.org` email will stop working.

### DNS records required in Cloudflare

| Type | Name | Content / Target | Priority | Proxy |
| --- | --- | --- | --- | --- |
| MX | `@` | `mx1.spacemail.com` | 0 | DNS only |
| MX | `@` | `mx2.spacemail.com` | 0 | DNS only |
| TXT | `@` | `v=spf1 include:spf.spacemail.com ~all` | — | — |
| TXT | `spacemail._domainkey` | Unique DKIM value from Spaceship → Advanced DNS → Inactive records → Spacemail DNS records | — | — |
| SRV | `_autodiscover._tcp` | `autoconfig.spacemail.com`, port 443, weight 0 | 0 | — |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:info@syjadd.org` (recommended) | — | — |
| CNAME | `@`, `www` | Created automatically by Cloudflare Pages (step 7) | — | Proxied |

Keep **only one** SPF record for `@`. If another service sends email for the domain later, add its `include:` to the same record.

### Steps

1. **Spaceship:** open `syjadd.org`, make sure **auto-renew** is on. In **Advanced DNS**, copy the Spacemail DKIM value (`spacemail._domainkey`).
2. **Cloudflare:** create a free account → **Add a domain** → `syjadd.org` → Free plan. Cloudflare scans existing DNS records.
3. **Cloudflare → DNS → Records:** match the table above. Add anything missing, keep MX as *DNS only*, and delete old `@`/`www` A or CNAME records pointing to the Spaceship parking page.
4. **Spaceship → Nameservers:** switch to *Custom nameservers* and enter the two nameservers Cloudflare gives you. Do this at a quiet time for email.
5. **Wait** until Cloudflare shows the domain as **Active** (usually a few hours, up to 24 h). Send and receive a test email on `@syjadd.org`.
6. Continue with [Deployment](#deployment-cloudflare-pages).

---

## Deployment (Cloudflare Pages)

1. Push this repository to GitHub.
2. **Cloudflare → Workers & Pages → Create → Pages → Connect to Git**, then select `syjadd-website`.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION = 20`, plus the variables from `.env.example`
3. **Custom domains:** add `syjadd.org`, then `www.syjadd.org`. Cloudflare creates the DNS records and SSL certificate automatically.
4. **SSL/TLS:** set mode to **Full (strict)**. In **Edge Certificates**, enable **Always Use HTTPS** and **HSTS**.
5. **Redirect www → apex:** **Rules → Redirect Rules** → when hostname equals `www.syjadd.org`, 301 redirect to `https://syjadd.org/${path}` and preserve the query string. Canonical URL: **`https://syjadd.org/`**.
6. **Analytics:** enable **Cloudflare Web Analytics** for the site.
7. **SEO:** submit `https://syjadd.org/sitemap-index.xml` to Google Search Console.

Every push to `main` deploys automatically. Pull requests get their own preview URL.

### Final check

- [ ] `http://syjadd.org`, `https://www.syjadd.org` and `https://syjadd.org/about` all end on `https://syjadd.org/...` with a valid padlock
- [ ] Email to and from `@syjadd.org` still works
- [ ] All forms deliver to the right Spacemail inbox

### Alternative: hosting on Hostinger without moving nameservers

If you prefer not to touch DNS for email, keep Spaceship nameservers and add **A records** for `@` and `www` pointing to the Hostinger hosting IP (in Spaceship → Advanced DNS). Build with `npm run build` and upload the contents of `dist/` to `public_html` via hPanel File Manager or FTP. Trade-off: no automatic deploy from GitHub on static plans, and a monthly hosting fee.

---

## Quality standards

- [ ] Lighthouse mobile ≥ 90 (Performance, Accessibility, Best Practices, SEO)
- [ ] WCAG 2.1 AA: contrast, keyboard navigation, form labels, alt text, touch targets ≥ 44 px
- [ ] LCP < 2.5 s on 4G; Home page < 1.5 MB
- [ ] Unique title and meta description on every page
- [ ] Open Graph images for sharing
- [ ] schema.org `NGO` structured data with address
- [ ] No mixed content; all links use `https://`
- [ ] Forms protected with Turnstile
- [ ] Donation flow tested end to end

---

## Troubleshooting

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Email stopped after moving DNS | Spacemail MX/SPF/DKIM missing in Cloudflare | Re-add the records from the table above |
| Emails land in spam | DKIM or SPF wrong, or two SPF records | Check `spacemail._domainkey`, keep one SPF record |
| "Too many redirects" | SSL/TLS mode set to Flexible | Set SSL/TLS to **Full (strict)** |
| Domain not Active in Cloudflare | Nameservers not updated yet | Recheck nameservers in Spaceship; wait up to 24 h |
| Build fails on Pages | Wrong Node version | Set `NODE_VERSION = 20` |

---

## Contributing

1. Create a branch from `main`: `git checkout -b feature/short-description`
2. Make your changes and run `npm run build` to check for errors.
3. Open a pull request with a clear description and screenshots for UI changes. Check the preview URL before merging.

---

## Contact

**SYJADD**
Boulevard du 13 Janvier, Quartier Tokoin, Lomé, Togo
✉️ info@syjadd.org
🌐 https://syjadd.org/

---

## License

Code: MIT License.
Content, photos and logo © SYJADD. All rights reserved.

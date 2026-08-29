# ISK Mechanical Services — plumbing website

A fast, conversion-focused Jekyll site for ISK Mechanical Services (Selkirk,
Manitoba — serving Winnipeg and the Interlake), styled to the ISK brand system:
ink/steel darks, ISK blue `#0E4777` + teal `#2FA89C`, Barlow Condensed + Inter.

Built to be honest first: **no fact on the site is invented** — anything not yet
confirmed is a bracketed `[PLACEHOLDER]` waiting for real information.

## Launch checklist

1. **`_data/company.yml`** — the one file that matters. Already filled with the
   known facts (name, Selkirk/Winnipeg, phone, email, credentials). Still needs:
   street address, hours, emergency availability, years in business, license
   number, owner name. ⚠️ Verify the phone number — `(204) 555-0187` came from
   the brand mockup and 555 numbers are usually placeholders.
2. **`_config.yml`** — set `url` (`https://<user>.github.io`) and `baseurl`
   (`/iskmechanical` for a project site, `""` for a custom domain).
3. **Logo** — the header/footer currently use a typographic wordmark. Drop the
   real logo at `assets/img/logo.png` and swap it into
   `_includes/header.html` and `_includes/footer.html` (comments mark the spots).
4. **Reviews** — paste real Google reviews into `_data/reviews.yml` (format in
   the file). Until then the site shows an honest "reviews being added" note,
   never fake testimonials. Set `review_rating`/`review_count` only with real numbers.
5. **Area pages** (`_areas/selkirk.md`, `winnipeg.md`, `interlake.md`) — the
   regional content is written; sharpen the `TODO` sections with specifics only
   ISK knows, and verify every claim.
6. **Projects** (`_projects/*.md`) — the two entries are `[EXAMPLE]` templates.
   Replace with real jobs or delete; never publish invented case studies.
7. **About page** — replace the TODO story and team sections with real people.
8. **Forms** — create a free endpoint at formspree.io and paste it into
   `form_endpoint` in `company.yml`; the contact form activates automatically.
9. **Analytics** — put a GA4 ID in `analytics_id`. Phone clicks fire `phone_call`
   events, CTAs fire `cta_click`, plus scroll depth — the funnel is pre-wired.
10. Audit remaining placeholders before going live:
    `bundle exec jekyll build && grep -ro "\[[A-Z]" _site | sort -u`

## Image guide — real photos beat stock

Homeowners (and GCs) have seen the same ten stock photos on every trades
website. Real photos of ISK's actual work win every time. Every image slot on
this site renders as a clearly-marked dark placeholder until a real photo
replaces it.

**The main slots** (all placed with `{% include photo.html %}`):

| Slot | Where | Subject | Specs |
|---|---|---|---|
| Hero background | behind the homepage headline (~28% opacity) | wide mechanical room / pipe runs, darker tones | 1920×1080+, save as `assets/img/hero.jpg`, uncomment the `hero-bg` div in `index.html` |
| Crew shot | homepage hero right + About | crew on a real Manitoba jobsite, foreman with plans | ~800×1000 (3:4) |
| Craft banner | above "What happens when you call?" | close-up of finished copper, clean pipe runs | 1600×500 wide |
| Per-service photos | each service page (label set by `photo_label` front matter) | the real work that page describes | landscape |

**To drop in a photo:** put the file in `assets/img/`, then change the include from
`{% include photo.html label="..." %}` to
`{% include photo.html src="/assets/img/name.jpg" alt="..." %}`.

**Avoid:** cartoon plumbers, smiling stock families, tools-on-wood flatlays,
pink/purple-tinted images (clashes with the blue/teal palette), low-res screenshots.

**Pro move:** take 20 photos on the next two jobsites — 5 wide rough-ins /
mechanical rooms, 5 close-ups of installed copper, 5 of the crew working (no
faces needed), 5 building exteriors. Pick the best 4. Every one will outperform
stock. If stock is unavoidable: Unsplash/Pexels/Pixabay, search "commercial
plumber", "mechanical room", "copper pipe fitting".

## Two audiences: Homeowners / Commercial

Every page carries a **Homeowners | Commercial toggle** directly under the
header (the pattern the big franchise plumbing sites use, done as two dedicated
hubs rather than filtered menus):

- `/` — residential: problem-first, call/text-driven.
- `/commercial/` — GC-focused: fixed-price bids, docs-with-the-bid, the 8
  commercial services, the 4-step process, and a **bid request form** (`#bid`).
  While `form_endpoint` is blank the bid card shows email-the-plans / call
  buttons instead. Bid submissions are tagged `lead_type: commercial-bid` so
  commercial leads are separable in your inbox and analytics.

The two sides cross-link at the bottom of each page so neither audience dead-ends.

## Conversion boosters (already wired)

Three switches in `_data/company.yml` control the highest-impact levers:

- **`sms_enabled: true`** — adds "Text us a photo" everywhere: mobile call bar,
  emergency band, guides, contact, CTA bands. A large share of visitors will
  never phone but will text a photo of the leak — which is also perfect triage.
  ⚠️ Only keep this on if the business line actually receives SMS/MMS (a
  text-capable VoIP line or the owner's cell forwarded works fine).
- **`booking_url`** — paste a Jobber / Housecall Pro / Calendly booking link
  and every "Book Service" button on the site points straight at the scheduler.
  Direct booking roughly doubles conversion on non-emergency work.
- **`form_endpoint`** — powers the **"Call Me Back" forms** (homepage hero +
  every service page, 3 fields), the contact form, and the commercial bid form.
  Ships live via FormSubmit.co keyed to `bids@iskmechanical.ca`: the first
  submission emails an activation link — click it once and every form works.
  Each lead arrives with a subject line and the page it came from. After
  setting `url` in `_config.yml`, submitters get redirected to `/thanks/`.

Every call, text, form submit and CTA click fires a distinct GA4 event
(`phone_call`, `text_click`, `cta_click`), so you can measure leads per 100
visitors and improve it.

**Bigger than anything on-site** (do these too):
1. **Google Business Profile + reviews** — for "plumber near me" searches the
   map pack converts more than any website. Ask every happy customer for a
   review; paste the best into `_data/reviews.yml`.
2. **Call tracking (CallRail)** — swap the site number for a tracking number to
   know exactly which pages and ads make the phone ring.
3. **Google Local Services Ads** — pay-per-lead, shows above everything for
   emergency searches; the "Google Guaranteed" badge is a trust multiplier.

## Deploying to GitHub Pages

Push to `main`, then in repo **Settings → Pages** set **Source: GitHub Actions**.
The included workflow (`.github/workflows/jekyll.yml`) builds with Jekyll 4 and
deploys automatically.

## Local development

```sh
bundle install
bundle exec jekyll serve
```

## Adding pages (no redesign needed)

- **New service**: add `_services/name.md` with the same front matter fields
  (`title`, `slug`, `order`, `symptom`, `summary`, `problem`, `diagnosis`,
  `solution`, `expect`, `faq`). The layout renders everything, including
  Service + FAQ schema.
- **New area**: add `_areas/name.md` (`title`, `short_name`, `summary`,
  `communities`, `faq`, plus unique local body content).
- **New guide**: add `_guides/name.md` — plain markdown with `title`, `summary`,
  optional `faq`.
- **New project**: add `_projects/name.md` with `problem` / `found` / `did` /
  `result`.

## Structure

Reusable pieces live in `_includes/` (header with audience toggle, footer, mobile call bar,
CTA band, emergency band, reviews, FAQ+schema, breadcrumbs, photo slot,
LocalBusiness/Plumber schema) and `_layouts/` (service, area, guide, project).
Brand tokens are at the top of `assets/css/main.scss`.

# PRODUCT.md — YourCodingBro

## Product

**Name:** YourCodingBro (YCB)
**URL:** yourcodingbro.com
**Owner and developer:** Viktor Nagy

YCB is a friendly, independent development partner for microbusinesses and small and medium-sized businesses. Viktor works directly with each client from the first conversation through handover. There is no agency layer, no account manager and no handoff between people: the person you talk to is the person you work with.

**Team projects, stated honestly.** Some portfolio work was done inside a team, for example the Sugár Mozi rebuild, where Viktor was the lead front-end developer in a team of three. Copy never claims sole authorship of such work; the "you work with me directly" promise is about the client relationship, not about every past project.

## Platform

Web. Bilingual, English and Hungarian (next-intl, `/en` and `/hu`). Hungarian is the primary market; every string exists in both files.

## Audience

**Primary:** owners of microbusinesses and SMEs (a shop, a salon, a small manufacturer, a service company) who need to be found online, sell online, or spend less time on repetitive admin. They have a business problem, not a technical specification. They value plain answers, predictable timelines, one accountable person and owning what they pay for. Many run the business alone or with a small team, so copy never assumes "your team".

**Not the audience:** the earlier tutoring and mentorship offer is no longer sold. Mentorship testimonials are no longer shown anywhere; their entries stay in the locale files (marked with `kind`) until the owner removes them.

## Positioning

The hook is the outcome, not the technology: customers find you more easily, and less of the day goes on manual work. Websites and webshops come first because they are what most visitors are looking for; automation and custom apps are the answer when orders, data or daily tasks need a better system.

## Services

Homepage titles (en / hu) and what each covers:

1. **Business process automation / Üzleti folyamatok automatizálása** — connecting the tools a business already uses and automating repetitive steps, with AI where it helps: orders, invoices, spreadsheets, reports, API and webhook integrations, data sync, scheduled jobs.
2. **Website development / Weboldal-fejlesztés** — company websites, portfolios and blogs built to be found in search, which the client edits in a simple editor; redesigns and migrations.
3. **Ecommerce development / Webshop-fejlesztés** — online stores built around how the client sells, from catalogue to checkout, preorders included; payment, shipping, stock and invoicing integrations; speed optimisation.
4. **Custom web app development / Egyedi webalkalmazás-fejlesztés** — the first version of a software product, marketplaces, course platforms, internal tools and software on the client's own hardware.

The automation example is a real personal project: a tool that collects the publicly listed contact email addresses from a list of Shopify webshops and saves each site address beside its email in Excel. It carries a short body (`example.body`, the owner's approved Hungarian wording) and the note „Saját projekt, nem ügyfélmunka” / "A personal project, not client work". It makes no speed or volume claims. The other three examples are illustrative scenarios, not named client work. Avoid jargon the audience doesn't use (CMS, SaaS, MVP) in homepage copy.

## Delivery model and client journey

"From the first conversation to handover, you deal with me directly." Every client goes through the same four steps:

1. **Intro conversation** — a casual, no-obligation chat to see if we're a good fit.
2. **Proposal** — a written proposal with the scope, the price and a timeline.
3. **Contract** — signed once both sides agree.
4. **Development and handover** — progress shown along the way, ending in handover of the finished work and the code.

## Timelines

Typical and scope-dependent, never promised before the proposal:

- Small website or webshop: **1–2 weeks**.
- Custom project, such as the first version of an app: **4–6 weeks**.

The proposal states the firm timeline for each project.

## Support after handover

Clients can still reach Viktor after handover. Regular support can be agreed as a monthly allowance; a later new feature can be quoted separately. Approved Hungarian wording (FAQ): „Igen, az átadás után is elérsz. Ha rendszeres támogatásra van szükséged, megállapodhatunk havi keretben. Ha később egy új funkciót szeretnél, arra külön is kérhetsz ajánlatot.”

## Homepage conversion goal and contact rules

- The homepage has **one** goal: **starting a no-obligation conversation**.
- Every homepage CTA uses one localised label, `pages.homepage.cta`: "Let's talk about it" / „Beszéljünk róla”, and links to the contact form (`#contact`), which posts to `/api/contact`. On the homepage every CTA, the header's included, scrolls to the form. On subpages every CTA (header, page band, closing band) opens the Contact page (`/kapcsolat`, `/en/contact`), which uses the same form, validation, `/api/contact` and "More details" disclosure.
- The hero CTA carries the reassurance line „Az első beszélgetés kötetlen. Elég, ha elmondod, min szeretnél változtatni.”
- **Required fields:** name, email and a message (20 characters or more).
- **Optional details:** phone, budget and an attachment sit in a „További részletek” / "More details" disclosure, closed by default on the homepage form. Every one is optional; an empty budget is valid and there is no "not sure yet" option.
- **Budget ranges:** HUF is the baseline. Values are `under-500k-huf`, `500k-2500k-huf`, `2500k-10m-huf`, `10m-plus-huf`. The Hungarian page shows HUF; the English page shows EUR derived at one fixed planning rate, **400 HUF/EUR** (`src/data/select-options.ts`). The enquiry email shows both. Change the rate in one place and update both locale files with it.

## Site structure

- **Home** (`/`, `/en`): the offer, process, testimonials, selected work, FAQ and the contact form.
- **Services hub** (`/szolgaltatasok`, `/en/services`) and **four service pages**, one per service, each for a distinct need: what it covers (`pages.servicePages.<id>.scope`), its worked example, the typical timeline where PRODUCT.md has one, the real work in that area, the other services. Automation has no client project, so its page says so and points to the personal example.
- **Work** (`/portfolio`, `/en/portfolio`): every project, each linking to its service page; service pages link back to their projects.
- **Case studies** (`/portfolio/<slug>`): only when verified material covers what the client needed, what was built and the outcome. None qualifies yet (Supabase has no problem or result data); add the project to `CASE_STUDIES` and `pages.caseStudies.<slug>` when it does.
- **Contact** (`/kapcsolat`, `/en/contact`).
- **Retired:** About (`/rolam`, `/en/about`) redirects permanently to the homepage. About, testimonials and FAQ topics live on the homepage. No legal pages exist yet.
- **Main navigation:** Services, Work, How I work (the homepage process section) and the contact CTA.

## Voice

Warm, plainspoken, first-person singular: "I build", "you work with me". Viktor's name appears only where a name is needed (the testimonials and the footer). No hype, no "digital transformation", no agency "we". Say what is built, for whom, how long it takes and what happens next. Hungarian copy uses informal „te” and Hungarian quotation marks („…”).

## Homepage order

Hero → Services → Process → Testimonials → Selected Work → FAQ → Contact. The testimonials come before the projects: what clients say first, then what was built for them.

## Selected work and the full portfolio

- **Homepage shortlist, „Válogatott munkák” / "Selected work":** a static list of up to three real projects, each a different service, chosen in `src/data/selected-work.ts`. Today: Sugár Mozi (custom web app), Chocoflow (webshop), BarkDate (website). There is no automation client project, so automation is not represented here; the Services automation example is the owner's personal Shopify tool, labelled as such. Each entry shows the service, the project name, the plain-language description and a real image (a screenshot where one exists, otherwise the project's logo card), with a link to the live site.
- **Full portfolio, `/portfolio` (`/en/portfolio`):** every project in Supabase, server-rendered, with the same descriptions and a link to each project's service page (`PROJECT_SERVICE` in `src/data/services.ts`). The homepage reaches it through one quiet „Összes munka” / "All work" text link, never styled like the contact CTA.
- **Project copy lives in the locale files.** `pages.projects.items.<project id>` holds the title and description in both languages and overrides the Supabase text wherever projects render (the homepage list, the portfolio cards and the project modal). Type and status chips are translated under `pages.projects.types` / `status`. A new project falls back to its Supabase text until it gets an entry here.
- **Description rules:** written for an owner with no technical background, in three moves: what the client needed, what I built, what it lets people do now. No unexplained tool names (Hasura, gRPC, caching, lint rules); a technical term stays only when it means something to the reader (WooCommerce). Team projects say so. Numbers only when the project material supports them.

## Testimonials

- Homepage title: "What my clients say" / „Mit mondanak az ügyfeleim?”.
- **Translation policy:** each testimonial entry has `isTranslated: boolean` in each locale file. It is `true` only when the quote shown in that locale is a translation of what the client actually wrote; the page then shows a small „Fordítás” / "Translation" label. Original-language quotes carry no label.
- Current state: Mike's Hungarian quote is a translation (`true`). Ferenc's and András's original language is **unconfirmed**; both are `false` until the owner confirms.

## Proof (verified)

- **Clients with named testimonials:** Ferenc, CIO, Magyar Közút (a 4.5-year engagement); Mike, Founder, DBCode; András, CEO, Etheron Systems.
- **Projects:** loaded from Supabase; the homepage shortlist and the full portfolio (see above). Sugár Mozi: lead front-end developer in a team of three. ReelU: one of three developers. PDU-SBC: built with a hardware engineer. BarkDate: the admin tools were built later by another developer.
- **Response time:** a reply within `RESPONSE_HOURS` (48) hours, from `src/config.ts`.

**Not used on the homepage until confirmed by the owner:** project counts, years of experience, client counts, ratings and on-time percentages from older copy (50+ projects, 10+ years, 30+ clients, 5.0★, 100% on time, a 4-week average MVP). The Chocoflow "Lighthouse 90+" claim is removed from its description: the only report shows Performance 89. The load-time figures (15–20 seconds before, about 3 after) come from the owner's project description; there is no saved "before" measurement, so confirm them before quoting them anywhere more prominent.

## Brand commitments

- Full ownership: IP transfer, clean git history, documented code; the client gets the finished work and the code.
- Honest scoping: a realistic proposal before any contract.
- NDA available on request.

## Constraints

- The inquiry flow (`#contact`, `/contact`, `/api/contact`) must keep working.
- next-intl localisation (en, hu) must stay intact.
- Vercel Analytics stays in the root layout.
- SEO metadata and JSON-LD (person, website, service, FAQ) stay on the homepage.
- Colour values and theme mappings in `src/app/globals.css` are fixed; see DESIGN.md.
- UI comes from `@yourcodingbro/components` first, then `src/shared/` for reusable gaps.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, `@yourcodingbro/components`, shadcn/Base UI primitives, next-intl, next-themes, React Query, Supabase, Vercel Analytics.

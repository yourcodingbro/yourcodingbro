---
name: YourCodingBro
description: Friendly, independent development partner for small and medium-sized businesses. Developer-grade precision, said in a warm first-person voice.
references:
  resend: design-references/resend/DESIGN.md (40%, developer-oriented direction, selective monospace)
  linear: design-references/linear/DESIGN.md (30%, spacing, alignment, component consistency)
  framer: design-references/framer/DESIGN.md (20%, marketing typography, composition, restrained motion)
  clay: design-references/clay/DESIGN.md (10%, warmth and expressive details)
colors:
  bg: "oklch(13.63% 0.0364 259.2)"
  surface: "oklch(21.69% 0.0442 257.41)"
  elevated: "oklch(25.52% 0.0612 260.93)"
  line: "oklch(34.62% 0.0736 256.04)"
  fg-primary: "oklch(98.42% 0.0034 247.86)"
  fg-secondary: "oklch(86.9% 0.0198 252.89)"
  fg-muted: "oklch(71.07% 0.0351 256.79)"
  fg-subtle: "oklch(63% 0.0407 257.42)"
  brand-lighter: "oklch(53.92% 0.1039 252.01)"
  brand-light: "oklch(45.92% 0.1039 252.01)"
  brand: "oklch(37.92% 0.1039 252.01)"
  brand-dark: "oklch(29.92% 0.1039 252.01)"
  brand-darker: "oklch(21.92% 0.1039 252.01)"
  brand-fg: "oklch(98.42% 0.0034 247.86)"
  secondary-lighter: "oklch(91.18% 0.0664 247.33)"
  secondary-light: "oklch(83.18% 0.0664 247.33)"
  secondary: "oklch(75.18% 0.0664 247.33)"
  secondary-dark: "oklch(67.18% 0.0664 247.33)"
  secondary-darker: "oklch(59.18% 0.0664 247.33)"
  secondary-fg: "oklch(23.56% 0.0546 251.96)"
  accent-lighter: "oklch(86.01% 0.1257 121.2)"
  accent-light: "oklch(78.01% 0.1257 121.2)"
  accent: "oklch(70.01% 0.1257 121.2)"
  accent-dark: "oklch(62.01% 0.1257 121.2)"
  accent-darker: "oklch(54.01% 0.1257 121.2)"
  accent-fg: "oklch(13.63% 0.0364 259.2)"
  contrast: "oklch(38.02% 0.0301 248.63)"
  contrast-fg: "oklch(98.42% 0.0034 247.86)"
  destructive: "oklch(50.37% 0.1792 20.66)"
  destructive-dark: "oklch(42.37% 0.1792 20.66)"
  destructive-darker: "oklch(34.37% 0.1792 20.66)"
  destructive-fg: "oklch(98.42% 0.0034 247.86)"
typography:
  display-xl: { fontFamily: Geist, fontSize: 4.5rem, fontWeight: 600, lineHeight: 1.0, letterSpacing: -0.04em }
  display-md: { fontFamily: Geist, fontSize: 2.5rem, fontWeight: 600, lineHeight: 1.05, letterSpacing: -0.04em }
  headline: { fontFamily: Geist, fontSize: 3rem, fontWeight: 600, lineHeight: 1.05, letterSpacing: -0.04em }
  quote: { fontFamily: Geist, fontSize: 2.5rem, fontWeight: 500, lineHeight: 1.25, letterSpacing: -0.025em }
  service-title: { fontFamily: Geist, fontSize: 2rem, fontWeight: 600, lineHeight: 1.2, letterSpacing: -0.035em }
  title: { fontFamily: Geist, fontSize: 1.25rem, fontWeight: 600, lineHeight: 1.35, letterSpacing: -0.02em }
  title-sm: { fontFamily: Geist, fontSize: 1.125rem, fontWeight: 600, lineHeight: 1.35, letterSpacing: -0.015em }
  body-lg: { fontFamily: Geist, fontSize: 1.125rem, fontWeight: 400, lineHeight: 1.65 }
  body: { fontFamily: Geist, fontSize: 1rem, fontWeight: 400, lineHeight: 1.65 }
  body-sm: { fontFamily: Geist, fontSize: 15px, fontWeight: 400, lineHeight: 1.6 }
  caption: { fontFamily: Geist, fontSize: 0.875rem, fontWeight: 400, lineHeight: 1.5 }
  mono: { fontFamily: Geist Mono, fontSize: 0.875rem, fontWeight: 500, lineHeight: 1.5 }
rounded: { sm: 6px, md: 10px, lg: 14px, xl: 18px, pill: 9999px }
spacing: { base: 4px, section: 96px, section-mobile: 80px, container: 1152px }
---

# YCB design system

The homepage of a friendly, independent developer who builds websites, webshops, automations and custom web apps for small and medium-sized businesses. It should read like a developer's precise work and sound like a person you'd want to call. Product truth lives in [PRODUCT.md](PRODUCT.md); this file says how it looks and behaves.

## Precedence

1. **YCB rules win.** The tokens in `src/app/globals.css`, the logo, Geist, and the rules in this file override anything in the references.
2. **Colour values and theme mappings in `globals.css` are fixed.** Use the tokens; never edit a value or add a literal colour. Light theme overrides only the grounds and foregrounds (`[data-theme="light"]`).
3. **The references are discipline, not clothes.** They are kept verbatim in `design-references/<brand>/DESIGN.md`. Borrow how they decide (spacing, restraint, hierarchy), never their fonts, colours, gradients or signature effects. Their weights are qualitative and independent of colour allocation.
4. **Scope.** These rules bind every page. The homepage and every subpage are wrapped, header and footer included, in `.ycb-home`, which carries the focus outlines, CTA colours, text wrapping, anchor offset and reduced-motion rules from `globals.css`.

## Visual direction

A neutral-first, developer-grade page that opens on an image-free brand band: the hook does the work, not a photo. `bg` carries the body, hairlines and two quiet `surface` bands separate sections, and big confident Geist headings set the hierarchy. Colour is spent on purpose: brand on the logo, the hero, the CTAs, the step markers and the contact band; accent on the hand-drawn underline, the example dots, the last step of the automation workflow and the preorder timeline's progress. Warmth comes from the first-person copy and the one stroke, never from decoration. Proof is real: the testimonials, then a short list of three shipped projects, with the full portfolio one quiet link away.

## Homepage surface map

Grounds change where the reading order changes, and alternate between `bg` and `surface` with uneven spacing so the page has a cadence rather than one repeated block. Brand opens and closes the page.

| Section | Ground | Grouped content | Focal point | Brand / accent use |
|---|---|---|---|---|
| Header | Transparent over the hero; on scroll a brand glass: `brand-darker/75` in dark, `brand-darker/90` in light, blur 24px, saturate 150%; solid `brand-darker` without backdrop-filter | | Logo | White logo and `brand-fg` controls in both themes |
| Hero | `brand-dark` band darkening to `brand-darker` (linear only, no glow), centred, no image | | The two-line hook | Accent underline; on-brand (accent) CTA; four low-emphasis service links |
| Services | `bg`, py 96–128px | Each example in a `surface` panel | Each service title | Accent dots; accent on the workflow's last step and on the preorder timeline's progress |
| Process | `surface` band, hairlines above and below | Timeline track on `elevated` | The four numbered markers | Brand markers and timeline bars; centred primary CTA |
| Testimonials | `bg` | | The lead quote (2.5rem) | Centred primary CTA |
| Selected work | `surface` band, hairlines above and below | Hairline-separated rows, images framed on `bg` | Each project name | Link underlines only; the "All work" link is a `homeLink`, never a button |
| FAQ | `bg` | Accordion on `surface` | The question list | Secondary hover and open states |
| Contact | `brand-darker` band | Form card on `surface` | The heading, then the form | The closing brand band |
| Footer | `bg` | | | |

Why two brand bands: the hero is the first and strongest moment, the contact band is the destination of every CTA. They differ in tone (a `brand-dark` → `brand-darker` gradient with a centred hook against flat `brand-darker` with a form) and everything between them stays neutral, so they bracket the page instead of competing. Between them the page alternates `bg` and `surface` once per section: Services `bg`, Process `surface`, Testimonials `bg`, Selected work `surface`, FAQ `bg`. Testimonials end on their centred CTA; the hairline and the shift to `surface` mark the turn from what clients say to what was built. The light-blue process band and the brand testimonials band stay retired: in dark theme the light band outranked every CTA.

## Site structure and shared templates

Pages (internal path → public URLs, hu / en; routes in `src/i18n/routing.ts`):

| Page | URLs | Template |
|---|---|---|
| Home | `/` · `/en` | Homepage sections |
| Services hub | `/szolgaltatasok` · `/en/services` | `ServicesHubPage`: the four services as rows, each linking to its page |
| Service pages | `/szolgaltatasok/{automatizalas, weboldal-fejlesztes, webshop-fejlesztes, egyedi-webalkalmazas-fejlesztes}` · `/en/services/{automation, website-development, ecommerce-development, custom-web-app-development}` | `ServicePage` (the service-page template) |
| Work | `/portfolio` · `/en/portfolio` | `PortfolioPage`: every project as a `WorkList` row |
| Case study | `/portfolio/<slug>` | `CaseStudyPage`; only for projects in `CASE_STUDIES` (none yet) |
| Contact | `/kapcsolat` · `/en/contact` | `ContactPage`: perks beside the shared `ContactForm` |

Retired: About (`/rolam`, `/en/about`) redirects permanently to the homepage in its locale (`next.config.ts`). Testimonials and FAQ live only on the homepage.

**`SubpageLayout`** (`src/lib/layout/SubpageLayout.tsx`) is the shell every subpage shares: the on-brand header; a `brand-dark` → `brand-darker` band (the hero in miniature) with breadcrumbs (also BreadcrumbList JSON-LD), the H1, one intro line and the CTA; the page's sections; a closing `brand-darker` contact band (heading from `contact.homeTitle`, CTA to the Contact page; off on the Contact page); the footer. **`PageSection`** gives sections the homepage's spacing (py 80–96px), container (`max-w-6xl`), heading scale and optional `surface` band with hairlines, plus an `action` slot for a quiet link such as "All work".

**Subpage surface map:** brand band → `bg` → `surface` (related work on service pages) → `bg` → brand contact band → footer. Both ends are brand, as on the homepage.

**`WorkList`** (`src/lib/components/work/WorkList.tsx`) renders projects for the homepage shortlist, the portfolio, service pages and case studies: image, service label (a link to the service page, except on that page), name, plain-language description and live link. Data comes server-side from `getWork` (`src/lib/queries/projects-server.ts`), so it is in the initial HTML. `PROJECT_SERVICE` in `src/data/services.ts` maps projects to services.

**CTA routing.** One wording, `pages.homepage.cta`. On the homepage every CTA, the header's included, scrolls to the form at `#contact`. On subpages every CTA opens the Contact page in the active locale (`HomeCta target="page"`). The Contact page hides the header CTA. Anchor targets sit below the 80px header (`.ycb-home [id]` scroll margin).

**Navigation.** Services (hub), Work (portfolio) and How I work (the homepage's `#process`, `/#process` from subpages), with the CTA beside them. The full bar shows from `lg`; below it the menu drawer holds the links and the CTA (at `md` the Hungarian bar did not fit). The current section has `aria-current="page"`. The footer lists the four service pages.

**SEO.** `pageMetadata` (`src/lib/seo.ts`) gives each subpage its title (the layout template adds "| YourCodingBro"), description, self-canonical and reciprocal hreflang for both locales, with x-default on the unprefixed (Hungarian, language-detecting) URL. The sitemap lists every page once per locale. Service pages carry Service JSON-LD.

## Reference influences

- **Resend, 40%: the developer direction.** Restrained dark grounds, hairline borders, framed panels, precise left-aligned layout. Monospace is a seasoning, used only for figures: step numbers and timeline values. No mono labels or mono body.
- **Linear, 30%: spacing and consistency.** One container (1152px), one section rhythm (96px, 80px on mobile), rows on one grid, hairline rows instead of card walls, quiet and consistent states on every control.
- **Framer, 20%: typography, composition, motion.** Geist 600 with −0.04em tracking; a 4.25rem hero, a 2.5rem lead quote; poster pacing with one idea per section; motion limited to state changes (hover, press, the accordion opening).
- **Clay, 10%: warmth.** First-person voice, the portrait slot, the hand-drawn olive underline under the headline's key phrase, 14–18px radii, concrete examples in place of abstractions.

## Colour: 60/30/10 as visual weight

60/30/10 describes the visual weight of the intentional colour, not page area: neutrals (`bg`, `surface`, `elevated`, `line`) carry most of the page.

**Brand, about 60% of the colour weight.** The strongest identity role: the logo, every primary CTA, the step markers and timeline bars, link underlines, primary focus rings, the hero (`brand-dark`) and header glass, and the contact band (`brand-darker`). On dark grounds brand fills use `brand-lighter` (`--homepage-cta-bg`), on light grounds `brand`.

| State | Token |
|---|---|
| Soft background | `brand-lighter` |
| Subtle emphasis, borders on dark | `brand-light`, `brand-lighter` |
| Rest | `brand` |
| Hover | `brand-dark` |
| Pressed | `brand-darker` |
| Content on brand | `brand-fg` |

**Complementary, about 30%, through `secondary`.** `secondary` is the component-facing name of the complementary palette. It carries supporting details (the timeline range, the text selection), secondary controls, regular hover, selected and open states, menus, ghost controls and soft badges.

| State | Token |
|---|---|
| Soft hover | `secondary-lighter` or `secondary-light` |
| Rest | `secondary` |
| Hover | `secondary-dark` |
| Pressed | `secondary-darker` |
| Content | `secondary-fg` |
| Ghost control | transparent with `fg-secondary`; hover `secondary-light` with `secondary-fg`; pressed `secondary` |
| Open item (FAQ) | `secondary/10` tint |

**Accent, 10% at most.** Small, deliberate highlights only: the hand-drawn underline (`accent` in both themes, since it sits on the brand hero) and the dots in the service examples. The accent CTA recipe (`.ycb-cta-on-brand`) is for a CTA that sits directly on a brand band: the hero CTA. Otherwise never in interaction states or large fills.

**Contrast.** Muted, disabled, unavailable, dormant and skeleton states, and subtle separation, paired with `contrast-fg`.

**Destructive.** Errors, critical warnings and risky actions: `destructive` at rest, `destructive-dark` hover, `destructive-darker` pressed, `destructive-fg` content.

**Foregrounds.** `fg-primary` (headings, key text), `fg-secondary` (body), `fg-muted` (supporting), `fg-subtle` (least important). All four pass 4.5:1 on `bg` and `surface` in both themes (dark `fg-muted` 7.8:1, light 6.2:1). On a coloured surface use its matching `*-fg`: `brand-fg` on the contact band, with `complementary-lighter` for its secondary text.

**Contrast rule for links.** `brand` text is too dark to read on the dark ground. Links on dark grounds are `fg-primary` text with a `brand-lighter` underline; on light they are `brand` text with a `brand` underline. Shared class: `homeLink` in `src/lib/layout/sections/HomeCta.tsx`.

**Focus.** Every interactive element on the homepage and in the header shows a 2px outline, offset 3px, the moment it receives keyboard focus: `brand-lighter` on dark, `brand` on light (`globals.css`, Homepage block). Package components' own focus rings are turned off where they would double it.

## Typography

Geist for everything, Geist Mono for figures only. Headings are one weight (600) and one colour per surface.

| Role | Size | Notes |
|---|---|---|
| Hero h1 | clamp(2.125rem, 9vw, 2.75rem) → 3rem (sm) → 3.75rem (lg) → 4.25rem (xl) | lh 1.02–1.06, −0.04em, `text-balance`, max 20ch, centred; two sentences, each its own line (`<line>` in the message); the key word carries the underline (`<mark>`) |
| Section h2 | 2.25rem → 3rem (sm); services 3.5rem (lg) | −0.04em |
| Lead quote | 1.5rem → 2.5rem (lg), weight 500 | −0.025em |
| Service title | 1.5rem → 2rem (sm) | −0.035em |
| Step and card titles | 1.125–1.25rem, 600 | |
| Body | 1rem–1.125rem, lh 1.65 | max 52–60ch |
| Small body | 15px | examples, steps, timelines |
| Caption | 0.875rem | roles, notes |
| Mono | 0.875rem, tabular figures | step numbers and timeline values only |

Body copy uses `text-wrap: pretty` and h2/h3 `balance` (`globals.css`, Homepage block). No eyebrows, no tracked capitals, no small caps, no gradient text, no one coloured word in a heading, no middle-dot meta strings.

## Spacing and layout

- 4px base. Sections `py-20 sm:py-24`; contact `py-20 sm:py-28`.
- One container: the package `Container` with `className="max-w-6xl"` (1152px), padding 16 / 24 / 32px, matching the header.
- Hairlines (`border-line`, `border-brand-light/60` on the contact band) separate rows and sections. One soft shadow at most per page.
- Left-aligned section headings. Centred only where a moment is about one action: the hero, and the CTA rows after Process and Testimonials.

## Responsive

- Mobile first, one column at 390px, no sideways scroll at 320px.
- Hero: centred, image-free, fills the first screen from `lg` (`min-h-[min(100svh,50rem)]`): the two-line hook, one supporting paragraph (60ch), the CTA, the reassurance note, then a hairline and four quiet anchor links (Automation, Website, Webshop, Custom development) to `#service-*`. Links are 44px tall and wrap on phones. No bio, portrait, photo, fact or client strip.
- Steps: a vertical list joined by a rule on phones, a row of four from `lg`.
- Timelines: label, bar and value in one row from `sm`; stacked on phones.
- Preorder timeline (Services, ecommerce example): a progress line, horizontal from `sm`, vertical on phones, with every dot centred on it. `CURRENT_STEP` in `Services.tsx` marks the current step (checkout). Completed steps and the segments up to the current step are `accent-dark`; upcoming steps and segments are `contrast` (`contrast-lighter` in the light theme, where `contrast` reads too heavy). The current dot is larger (14px against 8px, with a soft `accent-dark/20` ring), its label is semibold `fg-primary`, and the item carries `aria-current="step"`, so colour is never the only cue.
- Services: copy and example stacked on phones, alternating two-column rows from `lg`. The automation workflow is a container-query pipeline: stacked steps with down arrows below `@xl`, a row with right arrows from `@xl`.
- Selected work: one row per project. Phones: image (2:1 band) above the text. From `sm`: image and text side by side (2fr / 3fr, 1fr / 2fr from `lg`), image 16:10. Descriptions max 54ch (under 80 characters a line). The "All work" link sits right of the heading from `sm`, below the intro on phones, 44px tall.

## Imagery

- **Portrait:** not on the homepage since the hero hook replaced the bio. `Portrait` stays in `src/shared` for when a real photo exists.
- **Projects:** real project images from the portfolio.
- **Selected work:** a real screenshot where one exists (Sugár Mozi's booking pages on desktop and phones, `image` in `src/data/selected-work.ts`), otherwise the project's 1400×1024 logo card from Supabase. Logo images have empty alt text because the name sits beside them; screenshots get a description (`pages.homepage.work.imageAlt`). `sizes` match the rendered column (100vw / 40vw / 370px).
- **Project rows (everywhere):** `WorkList` uses the same images and `sizes`, `loading="lazy"`.
- No stock photography, illustrations, drawn device frames, logo walls, glows or glowing blobs. The hero gradient is linear; the one drawing is the underline stroke; the timeline bars are drawn from real figures.

## Motion

- Motion is state, not decoration: colour changes on hover at 150ms, the package button's 1px press, the accordion opening, the header turning to glass on scroll (300ms, colour, border and backdrop-filter only, fixed height so nothing shifts; the scrolled state is read on mount so a mid-page reload starts as glass). The homepage has no carousel; the full portfolio keeps its own.
- No scroll-triggered reveals. `FadeIn` and `Stagger` hide content until it enters the viewport, which leaves full-page captures and fast scrollers looking at empty space, so the homepage does not use them.
- Under `prefers-reduced-motion` nothing moves and nothing is hidden.
- Never animate width, height, top or left. Never `transition: all` in new code.
- Reduced motion: under `prefers-reduced-motion: reduce` anchor scrolling is instant and every homepage transition and animation (the accordion included) is cut to 0.01ms; the header's Framer Motion runs under `MotionConfig reducedMotion="user"`.

## Components

**From `@yourcodingbro/components` first.** Used on the homepage: `Button` (CTA, via `asChild`), `Container`, `Accordion` (FAQ). Its stylesheet is not imported, because its older token set would override the fixed values; `globals.css` instead `@source`s the package so Tailwind builds its classes from YCB tokens, and `globals.css` maps the shadcn names onto them (`primary` → brand, `secondary` → complementary, `muted` → contrast, `ring` → focus ring, `border` → line).

**`src/shared/` for reusable gaps** (typed, app-agnostic, kit candidates):
- `Steps` — numbered steps, vertical on phones, a row from `lg`; markers `brand-lighter` on dark and `brand` on light, body in `fg-secondary`.
- `Portrait` — square portrait slot with a labelled placeholder.

**Homepage-local compositions** (`src/lib/layout/sections/`): `Hero`, `Services` (four example forms keyed by service id: Flow, PageList, Timeline, Ledger; each service has `id="service-<id>"` for the hero links), `Process` (steps plus week-scaled timeline bars), `SocialProof`, `SelectedWork` (server component, `id="portfolio"` so the header's Work link still lands on it), `FAQ`, `HomeContact`, and `HomeCta`. Services exports `ServiceExample`, which the service pages reuse, and links each service to its page. Subpage templates live in `src/views/`.

**The CTA.** One wording, `pages.homepage.cta` ("Let's talk about it" / „Beszéljünk róla”), rendered by `HomeCta` in the hero, centred below the process timelines and after the testimonials, and in the header (routing: see Site structure). The header sits on brand on every page (transparent over the hero, brand glass once scrolled, white focus outline via `.ycb-header-on-brand`), has 44px controls on phones, and its mobile drawer is a modal dialog (focus moves in, Tab is trapped, Escape closes, focus returns to the toggle). On the homepage How I work and the CTA are anchors (`homeHref` in `src/data/nav-items.ts`); every other link is ordinary navigation through next-intl's `Link`.

**Buttons.** The CTA colours come from `globals.css`, not utilities: `HomeCta` renders `.ycb-cta-primary` on neutral grounds (dark: `brand-lighter` fill, 4.84:1 text, 3.95:1 against `bg`; light: `brand`, 9.6:1; hover and pressed step down the ladder) and `.ycb-cta-on-brand` only directly on a brand band (`accent` fill with `accent-fg`, 7.7:1; pressed `accent-darker` with `brand-fg`, 4.7:1). Pill, at least 48px tall, arrow after the label, the label wraps rather than clipping on narrow phones. The form submit is a `brand` pill on the white/`surface` card.

**Form (contact).** Every field has a visible sentence-case label tied to it (`htmlFor`/`useId`); errors use `destructive-text` with `role="alert"` and `aria-describedby`; field borders are `fg-muted` (3:1 against the card); name, email and message (20 characters or more) are required; on the homepage (`<ContactForm collapseOptional />`) phone, budget and attachment sit in a closed `<details>` disclosure, „További részletek” / "More details", with a hint line and a rotating chevron; budget ranges are HUF on `/hu` and EUR on `/en` (see PRODUCT.md); the phone country defaults from the page locale; the file input is visually hidden but stays in the tab order. The submit button matches the primary pill.

**Accordion (FAQ).** One framed list on `surface` (`rounded-2xl border-line`), triggers as ghost controls (hover `secondary-light` + `secondary-fg`, pressed `secondary`), open item tinted `secondary/10`.

## Don't

- Edit colour values or theme mappings in `globals.css`, or use literal colours.
- Import `@yourcodingbro/components/styles.css`.
- Add a second call to action wording, or a CTA that goes anywhere but the contact form.
- Use accent for states or large fills; use contrast for anything but muted, disabled and skeleton states.
- Radial glows behind the hero or any section, glows (`shadow-glow-brand-*`), gradient text (`.gradient-text`), gradient fills (the hero's linear tonal shift is the one exception), glowing blobs or floating badges on the homepage. They still exist in `globals.css` for subpages.
- Eyebrows, tracked capitals, mono labels or middle-dot strings.
- Repeat one card template across a grid; give each item the form its content needs.
- Invent figures, quotes or logos; unconfirmed stats stay off the page (see PRODUCT.md).

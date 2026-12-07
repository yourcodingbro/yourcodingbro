---
name: ycb-design
description: Use for any YourCodingBro (YCB) UI work in this repo — building or changing a page, section, component, style, copy on a page, colour, focus or hover state, or the homepage. Reads the product and design rules, reuses the YCB tokens and @yourcodingbro/components, and checks the result against the project rules. Homepage copy changes also go through the copy-editing skill, with every locale file kept in sync, before the work is done.
---

# YCB design work

Follow these steps for every UI, page or component change in this project.

## 1. Read the rules first

Before editing anything, read:

- [PRODUCT.md](../../../PRODUCT.md): positioning, audience, the four services, the single-developer delivery model, the client journey, timelines, the homepage's one conversion goal and the first-person voice.
- [DESIGN.md](../../../DESIGN.md): visual direction, colour and state rules (60/30/10 brand, secondary, accent), typography, spacing, responsive layout, imagery, motion and component conventions.

They win over your defaults. When they disagree with each other, PRODUCT.md decides what is said and DESIGN.md decides how it looks.

**The order of work for any change to a public page** (the homepage, the services hub and service pages, the portfolio, case studies, contact) (each step is detailed below):

1. Read [PRODUCT.md](../../../PRODUCT.md) and [DESIGN.md](../../../DESIGN.md).
2. Make the change (sections 2–3).
3. **Copy-editing audit** of all rendered copy, every locale, read as a microbusiness or SME owner (section 4).
4. **Copywriting fixes** for the lines the audit flags, applied in the locale files (section 4).
5. **Design audit** with the best-fit installed design skill: read the skills' docs and pick the one that fits the job (for a full-page technical pass, `impeccable` `audit`; for a heuristic UX review, `impeccable` `critique`). Use Hallmark only when the owner names it. Cover every affected page in both themes at 1440×900, 768×1024 and 390×844 (section 5).
6. **Fix and verify on the rendered page** (section 6). Present options before any new subjective design or content decision.

## 2. Inspect what exists

- **Tokens:** `src/app/globals.css`. Colour values and theme mappings are fixed: use the token utilities (`bg-brand`, `text-fg-secondary`, `hover:bg-secondary-light` …), never literal colours, and never edit a value. Light theme is `[data-theme="light"]`, reachable with the `light:` variant; `dark:` applies unless light is active.
- **Components:** `node_modules/@yourcodingbro/components/dist/index.d.ts` (Button, Badge, Input, Label, Select, Card, Accordion, Toaster, Container, FadeIn, Stagger, LanguageSwitcher, ThemeSwitcher) and its README.
- **Shared gaps:** `src/shared/` (`Steps`, `Portrait`).
- **Homepage compositions:** `src/lib/layout/sections/` and `src/app/[locale]/page.tsx`.
- **Subpages:** `SubpageLayout` and `PageSection` (`src/lib/layout/SubpageLayout.tsx`) wrap every subpage; the templates are in `src/views/` (`ServicesHubPage`, `ServicePage`, `PortfolioPage`, `CaseStudyPage`, `ContactPage`); routes in `src/app/[locale]/(subpages)/`, public URLs in `src/i18n/routing.ts`, metadata through `pageMetadata` (`src/lib/seo.ts`), projects through `WorkList` and `getWork`. DESIGN.md's "Site structure and shared templates" section describes them.
- **Copy:** `src/i18n/translations/en.json` and `hu.json`. Every visible string goes through next-intl, in both languages.

## 3. Build in this order

1. **Prefer the package.** Use `@yourcodingbro/components` when it has the part. Override classes through `className` (its `cn` merges like tailwind-merge). Do not import `@yourcodingbro/components/styles.css`: `globals.css` already `@source`s the package and maps its shadcn names to YCB tokens.
2. **Reusable gap → `src/shared/`.** If the kit lacks something reusable, add it there: typed props, exported `<Name>Props`, any hooks it needs, no app-specific copy or data, and export it from `src/shared/index.ts`.
3. **Page-specific → local.** Compositions for one page stay beside that page's sections.
4. **A new subpage** uses `SubpageLayout`, `PageSection` and `pageMetadata`, gets an entry in `routing.ts` (both locales) and in `src/app/sitemap.ts`, and is linked from the navigation or a related page. A page without enough real content stays out of the navigation and the sitemap.

Keep these rules from DESIGN.md:
- **Neutral first:** homepage grounds follow the surface map in DESIGN.md (brand hero and contact bands at the ends, `bg` and `surface` alternating between them, `elevated` sparingly). Do not add a coloured band without updating that map.
- **Brand is primary:** rest `brand`, hover `brand-dark`, pressed `brand-darker`, content `brand-fg`. Homepage CTAs use `.ycb-cta-primary` (or `.ycb-cta-on-brand` directly on a brand band) from `globals.css`.
- **Secondary handles regular hover, selected and open states**, and ghost controls.
- **Accent is for small highlights only.**
- **Contrast is for muted, disabled and skeleton states.**
- **Destructive is for errors.**
- **Focus:** the brand outline from `globals.css` must stay visible on every control.
- **One CTA:** one wording (`pages.homepage.cta`). On the homepage it scrolls to `#contact`; on subpages it opens the Contact page in the active locale (`HomeCta target="page"`).

## 4. Copy: `copy-editing` audit, then `copywriting` fixes

Any change to visitor-facing copy (any string in the locale files, or a component that adds, removes or reorders visible text), metadata and form, empty and error states included, is not done until the `copy-editing` skill has reviewed it.

1. **Start from what is there.** Check `git status` and the diffs first. Manual edits by the owner are the editorial baseline: keep their meaning, wording choices and removals, and finish them (drop code and keys they left behind) instead of reverting them. A change made in one locale is a decision for every locale.
2. **Follow PRODUCT.md.** Positioning, the four services, first-person singular voice, the one no-obligation CTA, and the proof rules: no invented figures, clients or quotes, and timelines stay scope-dependent ("typically", "depends on scope").
3. **Review the rendered copy, not just the JSON.** Open `/en` and `/hu` and read the page top to bottom as a first-time client: what is built, whether it fits their project, who they work with, and what happens when they get in touch. Then run the seven sweeps and the AI-tell check from `copy-editing` (mode B: restore the voice, don't rebuild it). No em dashes or "no X, no Y" lists in short copy.
4. **Sync every locale.** Change the same keys in `en.json` and `hu.json` with natural phrasing in each (Hungarian uses informal "te"). Add keys to both, remove obsolete keys from both after a repo-wide search for references, and keep keys that subpages still read (`contact.title`, `contact.perks`, `services.items` and others).
5. **Fix with `copywriting`.** Hand the flagged lines to the `copywriting` skill as point edits (situation C), in every locale. Keep the owner-approved lines (the hero, the CTA, the support FAQ answer in PRODUCT.md) unless the owner changes them.
6. **Check for gaps.** Both locale files must have identical key sets, every `t("…")` key used by the homepage must exist in both, and no Hungarian string may be left in English.

## 5. Design audit

- Run the chosen design skill against the rendered page, not just the source: its detector on `/hu` at 1440×900 and 390×844, plus a look at both themes (`localStorage.theme` = `light` / `dark`).
- Triage each finding against DESIGN.md: a finding that conflicts with a deliberate rule there (Geist, the UI mocks inside the service examples) is noted, not "fixed". Fix confirmed defects within scope and recheck the views they affect.

## 6. Verify before you finish

- `npx tsc --noEmit`, `npx eslint <changed files>`, and `npx next build` for anything beyond a small change.
- Open the page in the browser: 1440×900 and 390×844, dark and light themes, `/en` and `/hu`.
  - Every CTA lands on the contact form, and the hero's service links land on `#service-*` below the header.
  - The header turns to glass on scroll and back at the top; the mobile menu traps focus, closes on Escape and returns focus to the toggle.
  - The menu bar fits at 1024 and the drawer takes over below `lg`.
  - Both contact entry points (the homepage form, the Contact page) validate and submit, with the optional details empty and filled. Do not send real enquiries without the owner's go-ahead: `/api/contact` emails the owner.
  - Tab through the page: the focus outline is visible on every control.
  - No horizontal overflow.
  - Content stays visible under reduced motion.
- For copy changes: no raw keys or English fallbacks on `/hu`, and every CTA still reads `pages.homepage.cta` in both languages.
- Check the result against DESIGN.md's Don't list and PRODUCT.md's voice and proof rules: no invented figures, quotes or logos, and no unconfirmed stats.
- If a deliberate design decision changed, update DESIGN.md (and PRODUCT.md for product facts) in the same change.

## 7. Recurring site audit

Run this after any change to routes, navigation or templates, and before a release:

1. **Routes:** every page in `src/app/sitemap.ts` returns 200 in both locales with a distinct H1 and title; its canonical is itself and its hreflang lists both locales plus x-default; retired URLs (`/rolam`, `/en/about`) answer 308 to their replacement; unknown slugs answer 404. Check on a production build (`npx next build` then `npx next start`); the dev server can return a stray 500 while it reloads.
2. **Links:** primary content and internal links are in the server HTML (`curl` the page); service pages and their projects link both ways; the language switcher keeps the visitor on the same page.
3. **Design:** the design skill's detector and screenshots on every page (section 5).
4. **Copy:** the `copy-editing` pass across all rendered text in both locales (section 4).
5. Record structural decisions in PRODUCT.md and DESIGN.md.

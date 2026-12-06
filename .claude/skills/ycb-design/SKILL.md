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

**The order of work for any homepage change** (each step is detailed below):

1. Read [PRODUCT.md](../../../PRODUCT.md) and [DESIGN.md](../../../DESIGN.md).
2. Make the change (sections 2–3).
3. **Copy-editing audit** of all rendered copy, every locale, read as a microbusiness or SME owner (section 4).
4. **Copywriting fixes** for the lines the audit flags, applied in the locale files (section 4).
5. **Design audit** with the best-fit installed design skill: read the skills' docs and pick the one that fits the job (for a full-page technical pass, `impeccable` `audit`; for a heuristic UX review, `impeccable` `critique`). Use Hallmark only when the owner names it. Cover the whole page in both themes at 1440×900 and 390×844 (section 5).
6. **Fix and verify on the rendered page** (section 6). Present options before any new subjective design or content decision.

## 2. Inspect what exists

- **Tokens:** `src/app/globals.css`. Colour values and theme mappings are fixed: use the token utilities (`bg-brand`, `text-fg-secondary`, `hover:bg-secondary-light` …), never literal colours, and never edit a value. Light theme is `[data-theme="light"]`, reachable with the `light:` variant; `dark:` applies unless light is active.
- **Components:** `node_modules/@yourcodingbro/components/dist/index.d.ts` (Button, Badge, Input, Label, Select, Card, Accordion, Toaster, Container, FadeIn, Stagger, LanguageSwitcher, ThemeSwitcher) and its README.
- **Shared gaps:** `src/shared/` (`Steps`, `Portrait`).
- **Homepage compositions:** `src/lib/layout/sections/` and `src/app/[locale]/page.tsx`.
- **Copy:** `src/i18n/translations/en.json` and `hu.json`. Every visible string goes through next-intl, in both languages.

## 3. Build in this order

1. **Prefer the package.** Use `@yourcodingbro/components` when it has the part. Override classes through `className` (its `cn` merges like tailwind-merge). Do not import `@yourcodingbro/components/styles.css`: `globals.css` already `@source`s the package and maps its shadcn names to YCB tokens.
2. **Reusable gap → `src/shared/`.** If the kit lacks something reusable, add it there: typed props, exported `<Name>Props`, any hooks it needs, no app-specific copy or data, and export it from `src/shared/index.ts`.
3. **Page-specific → local.** Compositions for one page stay beside that page's sections.

Keep these rules from DESIGN.md:
- **Neutral first:** homepage grounds follow the surface map in DESIGN.md (brand hero and contact bands at the ends, `bg` and `surface` alternating between them, `elevated` sparingly). Do not add a coloured band without updating that map.
- **Brand is primary:** rest `brand`, hover `brand-dark`, pressed `brand-darker`, content `brand-fg`. Homepage CTAs use `.ycb-cta-primary` (or `.ycb-cta-on-brand` directly on a brand band) from `globals.css`.
- **Secondary handles regular hover, selected and open states**, and ghost controls.
- **Accent is for small highlights only.**
- **Contrast is for muted, disabled and skeleton states.**
- **Destructive is for errors.**
- **Focus:** the brand outline from `globals.css` must stay visible on every control.
- **Homepage CTA:** one call to action wording (`pages.homepage.cta`) that always opens the contact form.

## 4. Copy: `copy-editing` audit, then `copywriting` fixes

Any change to visitor-facing homepage copy (a string in `pages.homepage.*`, `globals.header` or `globals.footer`, or a component that adds, removes or reorders visible text) is not done until the `copy-editing` skill has reviewed it.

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
  - The carousel's active dot follows arrows, dots and swipes.
  - The contact form submits with the optional details empty and with them filled.
  - Tab through the page: the focus outline is visible on every control.
  - No horizontal overflow.
  - Content stays visible under reduced motion.
- For copy changes: no raw keys or English fallbacks on `/hu`, and every CTA still reads `pages.homepage.cta` in both languages.
- Check the result against DESIGN.md's Don't list and PRODUCT.md's voice and proof rules: no invented figures, quotes or logos, and no unconfirmed stats.
- If a deliberate design decision changed, update DESIGN.md (and PRODUCT.md for product facts) in the same change.

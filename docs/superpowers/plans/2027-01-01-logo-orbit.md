# OneHRDesk Logo Orbit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Connect the site to its logo and reward deliberate exploration.

**Architecture:** Preserve `LogoMark.astro` byte for byte. Use existing colour tokens and separate the effects on the wrapper, triangle and circles so their transforms do not compete. Keep the link usable without scripts.

**Tech Stack:** Astro, SVG, CSS, TypeScript and browser tests.

**Spec:** `docs/superpowers/specs/2027-01-01-logo-orbit-design.md`

## Global Constraints

Keep the wordmark still, the golden thread visible and the palette restrained. No new dependencies, copy, blocking overlays, navigation delays or idle animation. Respect reduced motion and Astro page swaps.

## Review Focus

- A quick pass over the header must not launch the orbit.
- A sustained hover must stop after one excursion.
- Moving away or changing motion preferences must cancel pending effects.
- Activating Home must work during animation, including with a keyboard.
- Touch and narrow screens must keep the menu usable.

### Task 1: Colour and visual hierarchy

**Files:** `src/styles/global.css`, `src/components/{Header,Footer,WorkforceArt,RecordPreview,ThreadStory,PlacementBoard,SiteMap,CycleDial,MonthlyChart,CostComparison}.astro`, `scripts/verify.mjs`.

**Interfaces:** Consume `--logo-purple`, `--logo-line`, `--logo-orange` and `--logo-purple-light`; keep existing control attributes.

- [ ] Add checks for unchanged logo geometry, Home links and palette use outside the brand. Run `npm run verify` to confirm missing accents.
- [ ] Use lavender for thread connections, purple for active states and orange for small markers. Echo the two purple points and one orange point in the three-stage preview. Keep teal chart bars, highlight the selected bar, retain labels and underlines. Check slider contrast on dark green.
- [ ] Run `npm run build` and `npm run verify`. Check colour contrast and compare 320, 390 and 1440 px views. Commit the palette changes.

### Task 2: Logo interactions

**Files:** `src/components/{Header,Footer,WorkforceArt}.astro`, `src/styles/global.css`, `scripts/verify.mjs`.

**Interfaces:** Use `.header-brand`, `.brand-mark`, `.logo-mark__node`, `.logo-mark__link`, `.footer-brand-link` and `.workforce .pulse`. Bind once per page, clean up before Astro swaps.

- [ ] Test the existing preview: assert zero orbits after a 200 ms hover, one rotation by 1.4 s and one excursion by 3.5 s, with no repeat after 7 s. Confirm the sustained-hover assertions fail first.
- [ ] Replace the current tilt and node bounce with the spec sequence. Use the existing 700 ms reveal and 200 ms return tokens. Constrain travel to the mark’s safe area; decorative trails ignore pointer events.
- [ ] Add homepage ripple and thread feedback, tap feedback and footer unfolding. Preserve native link destinations, modifier clicks, focus and return to top.
- [ ] Test early leave, rapid re-entry, live reduced-motion changes, keyboard Home during orbit, mobile menu taps and repeated navigation. Verify the mark always returns to its initial geometry and no page overflows.
- [ ] Run `npm run build`, `npm run verify`, `git diff --check` and `git diff --exit-code 692c9a5 -- src/components/LogoMark.astro`. Expect all to pass. Commit the interactions and review the local preview before publishing.

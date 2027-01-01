# Golden Thread Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans.

**Goal:** Show one workforce record travelling through OneHRDesk.

**Architecture:** Shared Astro layout, original SVG artwork and responsive CSS. Keep the existing router and progressively enhance the journey.

**Tech Stack:** Astro, TypeScript, CSS, SVG

**Spec:** Approved creative plan in the conversation: cinematic editorial layouts and interactive product storytelling.

## Global Constraints
Preserve palette, typography, routes, copy and pricing. Respect reduced motion. Avoid forced scrolling.

## Review Focus
Rapid changes must settle on the last stage. Narrow phones must retain the wordmark. All eight stages must survive disabled scripts. Reduced motion must preserve content. Child routes must identify their parent.

### Task 1: Carry the golden thread across all pages

**Files:** `scripts/verify.mjs`, `src/pages/index.astro`, `src/components/{Header,ThreadStory,PageHero,FamilyRows,CycleDial,CtaBand}.astro`, `src/styles/global.css`, new artwork in `src/components/`.

**Interfaces:** Consume `thread` from `src/data/home.ts`. Keep eight `data-thread-node` buttons and static fallback notes.

- [ ] Extend built-page tests for compact journey, artwork, cycle labels and section indicators. Run `npm run verify`; expect missing elements.
- [ ] Draw the hero and audience art. Replace scroll triggers with direct stage selection and a visible counter.
- [ ] Connect page illustrations, menus, demos and supporting layouts through shared motion and typography.
- [ ] Run `npm run build` then `npm run verify`; expect all checks passing.
- [ ] Browser check every route, rapid stage selection, narrow wordmark, script-free notes, reduced motion and active section links. Review screenshots at desktop and phone sizes.

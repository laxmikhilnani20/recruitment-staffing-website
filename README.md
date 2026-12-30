# OneHRDesk — website

The static marketing website for **OneHRDesk**, the Recruitment & Staffing Platform, built with [Astro](https://astro.build) (v7). It has exactly three pages:

| Page | URL | Source |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` |
| About Us | `/about/` | `src/pages/about.astro` |
| Contact | `/contact/` | `src/pages/contact.astro` |

The brand is **OneHRDesk** (`site.brandName` in `src/data/site.ts`): the header shows the logo mark (`src/components/LogoMark.astro`) plus the "OneHRDesk" wordmark alongside the navigation and CTA, and the footer shows "OneHRDesk" above "Recruitment & Staffing Platform". Page titles are `OneHRDesk | Recruitment & Staffing Platform` (Home), `About Us | OneHRDesk` and `Contact | OneHRDesk`.

## Requirements

- Node.js 22.23.4 or newer (required by Astro 7)
- npm 9.6.5 or newer

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:4321/recruitment-staffing-website/>.

## Build

```bash
npm run build
```

The static site is written to `dist/`:

- `dist/index.html` — Home
- `dist/about/index.html` — About Us
- `dist/contact/index.html` — Contact

To check the production build locally:

```bash
npm run preview
```

Then open <http://localhost:4321/recruitment-staffing-website/>.

## Where to change things

### Brand name

`src/data/site.ts` → `site.brandName` (`OneHRDesk`). The header (`src/components/Header.astro`) shows `LogoMark` plus the "OneHRDesk" wordmark (the wordmark is hidden below 768px so the four nav links fit at 360px), and the footer (`src/components/Footer.astro`) shows "OneHRDesk" above "Recruitment & Staffing Platform". Page titles are built from `site.brandName` and `site.productName` in `src/layouts/BaseLayout.astro`: Home is `OneHRDesk | Recruitment & Staffing Platform`, About Us is `About Us | OneHRDesk` and Contact is `Contact | OneHRDesk`.

The planned domain is `onehrdesk.com`, and the contact email is the placeholder `hello@onehrdesk.com` until that domain is live. Until then the site runs on GitHub Pages under the `/recruitment-staffing-website/` base path (see "Site URL and base path").

### Contact details

`src/data/site.ts` → `site.contact`:

```ts
contact: {
  email: 'hello@onehrdesk.com', // placeholder until onehrdesk.com is live
  phone: '+91 00000 00000',     // placeholder
  location: 'India',
},
```

These values are used by the footer (`src/components/Footer.astro`), the contact details card on the Contact page (`src/components/ContactForm.astro`) and the demo form's success message. The email in the success message is inlined at build time, so rebuild after changing it.

### Content

All copy lives in `src/data/`:

- `src/data/site.ts` — brand name, product name, description, navigation items (Home, About Us, Pricing → `/#pricing`, Contact), contact details, social links (Facebook, LinkedIn, Instagram, X — placeholder URLs) and `withBase()`, which prefixes internal links with the site's base path.
- `src/data/pricing.ts` — the Pricing section on Home: the flat plan (₹10,000 per month for up to 50 employees on payroll), the per-employee plan (₹900 per employee per month), and the notes (prices exclude 18% GST, 14-day free trial, annual billing at a discount). Rendered by `src/components/PricingCards.astro` in the `#pricing` section of `src/pages/index.astro` and linked from the "Pricing" nav item.
- `src/data/home.ts` — Home page: the thread stages and their explanations, the four module families and their twelve modules (including Attrition data and Manpower budget in "Run & grow"), the gates and gate facts, the "Built to be easy" points, the roles, the "Follow one candidate" walkthrough steps, the "New in this version" notes and the differentiators.
- `src/data/about.ts` — About Us page: pillars, principles, roadmap, never list.
- `src/data/contact.ts` — Contact page: topics and FAQs.

The Home page is diagram-led and has twelve modules plus a `#pricing` section. The thread diagram, the module details, the walkthrough and the "New in this version" notes are interactive. Module details, FAQs and "New in this version" use native `<details>`, so they work with JavaScript disabled; the thread diagram and walkthrough fall back to plain lists when JavaScript is disabled (see `src/components/ThreadDiagram.astro` and `src/components/Walkthrough.astro`).

The pages render those files through the shared components in `src/components/` and the shared layout in `src/layouts/BaseLayout.astro`.

### Design tokens

`src/styles/global.css` — the `:root` block at the top of the file holds every colour, font, type size, layout and motion token used across the site. Components reference them with `var(--…)`; add or adjust a token there rather than writing literal values in component styles. Colours, fonts and type sizes are fully tokenised and the shared motion tokens live in `:root` too; component styles may still contain literal spacing and size values (padding, gaps, widths, breakpoints), but no animation or transition duration is hardcoded.

Motion tokens: `--ease` (`cubic-bezier(0.23, 1, 0.32, 1)`), `--ease-in-out` (`cubic-bezier(0.77, 0, 0.175, 1)`), `--dur-micro` (120ms), `--dur-short` (200ms), `--dur-long` (280ms) and `--dur-reveal` (700ms). `@keyframes rise` (18px travel) is used for the hero entrance; scroll reveals use the `[data-reveal]` transition (20px travel over `--dur-reveal`); `@keyframes rise-sm` (8px travel) is the small text swap used by module details, FAQ answers, "New in this version" details, walkthrough steps, the contact form success message and the thread detail panel. Hover transform effects only run inside `@media (hover: hover) and (pointer: fine)`. All animations respect `prefers-reduced-motion`.

### Fonts

Fraunces (display) and Public Sans (body) are loaded from Google Fonts by the `<link>` in `src/layouts/BaseLayout.astro`; the fallback font stacks are defined in `src/styles/global.css` (`--font-display`, `--font-body`), so the site stays readable if Google Fonts is unavailable.

### Site URL and base path

The site is served as a GitHub Pages project site at <https://laxmikhilnani20.github.io/recruitment-staffing-website/>, so `astro.config.mjs` sets `site: 'https://laxmikhilnani20.github.io'` and `base: '/recruitment-staffing-website'`. Every internal link and asset path goes through `withBase()` in `src/data/site.ts`, which prefixes `import.meta.env.BASE_URL`. The planned custom domain is `onehrdesk.com`; to serve the site from that domain root later, remove `base` from `astro.config.mjs` — `withBase()` then returns `/…` paths unchanged. `astro.config.mjs` has not been changed yet.

## Product documents

The BRD, founder's guide, FRD, user stories, business flows, app module design and questionnaire are in [`docs/product/`](docs/product/README.md).

## Deploy

The site is fully static. Run `npm run build` and deploy the contents of `dist/` to any static host.

Links use directory-style URLs with trailing slashes (`/about/`, `/contact/`, prefixed by the base path) because `build.format: 'directory'` is set in `astro.config.mjs`.

### GitHub Pages (configured)

`.github/workflows/deploy.yml` builds the site with `withastro/action@v6` and deploys it with `actions/deploy-pages@v5` on every push to `three-page-website` (or manually from the Actions tab). The repository's Settings → Pages → Source must be **GitHub Actions**.

Live URL: <https://laxmikhilnani20.github.io/recruitment-staffing-website/>

### Vercel

- Import the repository; framework preset: Astro.
- Build command: `npm run build`
- Output directory: `dist`

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

### Cloudflare Pages

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`

### Any other static host

Upload the contents of `dist/` to the web root, keeping the `about/` and `contact/` directories as they are (for example an S3 bucket + CloudFront, or nginx).
The build is configured for the project site path `/recruitment-staffing-website/`; to serve it at a domain root instead (for example an S3 bucket, or a GitHub Pages user site), remove `base` from `astro.config.mjs` and rebuild.

## Notes

- The contact form is a demo: `src/components/ContactForm.astro` validates the fields in the browser and shows a success message. It does not send anything and makes no network request.
- With JavaScript disabled, all content, the FAQ and the module details (native `<details>`) still render, and the thread diagram and walkthrough fall back to plain lists; only the form falls back to the browser's native validation.
- Motion is progressive enhancement: the hero entrance, scroll thread, scroll reveals, the thread detail panel, the module details, FAQs, "New in this version" notes, walkthrough steps and the contact form success message all use the motion tokens in `src/styles/global.css` and respect `prefers-reduced-motion`, and all content stays visible with JavaScript disabled (see `src/styles/global.css`, `src/components/ThreadDiagram.astro` and `src/components/Walkthrough.astro`).
- Git ignores `node_modules/`, `dist/`, `.astro/`, `.DS_Store` and `.hallmark/` (see `.gitignore`), so the build output and design-tool scratch files are never committed.

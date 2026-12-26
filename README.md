# Recruitment & Staffing Platform — website

The static marketing website for the Recruitment & Staffing Platform, built with [Astro](https://astro.build) (v7). It has exactly three pages:

| Page | URL | Source |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` |
| About Us | `/about/` | `src/pages/about.astro` |
| Contact | `/contact/` | `src/pages/contact.astro` |

The brand name is intentionally blank for now: the header's brand slot shows only the abstract logo mark (`src/components/LogoMark.astro`) alongside the navigation and CTA, and page titles end with "Recruitment & Staffing Platform" (Home's title is exactly "Recruitment & Staffing Platform"; About Us and Contact read "About Us | Recruitment & Staffing Platform" and "Contact | Recruitment & Staffing Platform").

## Requirements

- Node.js 22.23.4 or newer (required by Astro 7)
- npm 9.6.5 or newer

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:4321/>.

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

Then open <http://localhost:4321/>.

## Where to change things

### Brand name

`src/data/site.ts` → `site.brandName` (currently `''`). Nothing renders a wordmark yet; when the name is chosen, set it there and add it to the places it should appear (for example `src/components/Header.astro` and `src/components/Footer.astro`). Page titles are built from `site.productName` in `src/layouts/BaseLayout.astro`: pages pass their own title and it is prefixed to the product name ("Page | Recruitment & Staffing Platform"), while Home passes `site.productName` directly so its title is exactly "Recruitment & Staffing Platform".

### Contact details

`src/data/site.ts` → `site.contact`. Currently placeholders:

```ts
contact: {
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  location: 'India',
},
```

These values are used by the footer (`src/components/Footer.astro`), the contact details card on the Contact page (`src/components/ContactForm.astro`) and the demo form's success message. The email in the success message is inlined at build time, so rebuild after changing it.

### Content

All copy lives in `src/data/`:

- `src/data/site.ts` — product name, description, navigation items and contact details.
- `src/data/home.ts` — Home page: thread stages and facts, module names, differentiators, what's new, rules and the journey steps in the ticker.
- `src/data/about.ts` — About Us page: pillars, principles, roadmap, never list.
- `src/data/contact.ts` — Contact page: topics and FAQs.

The Home and About pages are intentionally minimal (very little copy); edit the data files in `src/data/` to change the text. The About Us page is close to its word budget (about 200 visible words), so trim as you add.

The pages render those files through the shared components in `src/components/` and the shared layout in `src/layouts/BaseLayout.astro`.

### Design tokens

`src/styles/global.css` — the `:root` block at the top of the file holds every colour, font, type size, layout and motion token used across the site. Components reference them with `var(--…)`; add or adjust a token there rather than writing literal values in component styles. Colours, fonts and type sizes are fully tokenised and the shared motion tokens live in `:root` too; component styles may still contain literal spacing, duration and size values (padding, gaps, widths, breakpoints).

### Fonts

Fraunces (display) and Public Sans (body) are loaded from Google Fonts by the `<link>` in `src/layouts/BaseLayout.astro`; the fallback font stacks are defined in `src/styles/global.css` (`--font-display`, `--font-body`), so the site stays readable if Google Fonts is unavailable.

### Site URL

`astro.config.mjs` → `site` is the placeholder `https://example.com`. Replace it with the real domain before deploying so canonical URLs are correct.

## Deploy

The site is fully static. Run `npm run build` and deploy the contents of `dist/` to any static host.

Links use directory-style URLs with trailing slashes (`/about/`, `/contact/`) because `build.format: 'directory'` is set in `astro.config.mjs`. Serve `dist/` from the root of a domain so the root-relative links resolve.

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
For GitHub Pages, this only works as a user/organization site (`<user>.github.io`) or with a custom domain, served at the domain root; a GitHub Pages project site is served from `/<repo>/`, where the root-relative `/about/` and `/contact/` links would break unless the site's `base` and the links are changed accordingly.

## Deploy from GitHub Actions (FTP / SFTP)

`.github/workflows/deploy.yml` builds the site (`npm ci && npm run build`) and uploads `dist/` to your server on every push to `three-page-website`, or manually from the Actions tab:
- `FTP_PROTOCOL` other than `sftp` (`ftp`, `ftps`, `ftps-legacy`): uses [`SamKirkland/FTP-Deploy-Action@v4.3.6`](https://github.com/SamKirkland/FTP-Deploy-Action).
- `FTP_PROTOCOL=sftp`: uses [`wlixcc/SFTP-Deploy-Action@v1.2.6`](https://github.com/wlixcc/SFTP-Deploy-Action) with `local_path: ./dist/`.

(The `fjavifabre/astro-sftp-deploy@v2.0.2` wrapper uses the same two actions, but its SFTP branch passes `local-path` instead of `local_path`, so it would upload the whole repository instead of `dist/`. The workflow calls the actions directly.)

Add these repository secrets (Settings → Secrets and variables → Actions):

| Secret | Required | Meaning |
|---|---|---|
| `FTP_SERVER` | yes | FTP/SFTP server hostname or IP |
| `FTP_USERNAME` | yes | FTP/SFTP username |
| `FTP_PASSWORD` | yes | FTP/SFTP password |
| `FTP_DIRECTORY` | no | Remote path relative to the FTP root, ending with `/` (default `public_html/`) |
| `FTP_PROTOCOL` | no | `ftp` (default), `ftps`, `ftps-legacy` or `sftp` |
| `FTP_PORT` | no | Remote port (default `21` for FTP, `22` for SFTP) |

The workflow uses Node 24 because Astro 7 needs Node 22.23.4 or newer.

## Notes

- The contact form is a demo: `src/components/ContactForm.astro` validates the fields in the browser and shows a success message. It does not send anything and makes no network request.
- With JavaScript disabled, all content and the FAQ (native `<details>`) still render; only the form falls back to the browser's native validation.
- Motion is progressive enhancement: the hero entrance, scroll thread, scroll reveals and the pauseable journey ticker all respect `prefers-reduced-motion`, and all content stays visible with JavaScript disabled (see `src/styles/global.css` and `src/components/ThreadTicker.astro`).
- Git ignores `node_modules/`, `dist/`, `.astro/`, `.DS_Store` and `.hallmark/` (see `.gitignore`), so the build output and design-tool scratch files are never committed.

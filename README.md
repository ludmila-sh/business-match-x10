# Business Match Minsk

A Russian-language static landing page for Бизнес Мэтч, a Minsk community for entrepreneurs, specialists and practitioners.

## Quick start

Requirements: Node.js `>=22.23.4`.

1. Install the locked dependencies: `npm ci --ignore-scripts`
2. Start the local site: `npm run dev`
3. Open the local URL printed by Astro (usually `http://localhost:4321`).

## Configuration

There are no runtime environment variables. The site is static and uses no server-side secrets.

## Usage

Edit `src/content/site.json` to update page copy, FAQ, meeting details, contacts and approved testimonials. The registration buttons use the reusable HTTPS Google Forms link. The site has no admin panel, backend or application-data storage. In `videoShowcase.slots`, set a portrait's `biography` to publish its reverse side. The development server displays clearly marked sample text while biographies are pending.

For approved gallery photos, put optimized public copies in `public/media/` and add their path, alternative text and caption to the `gallery.images` list in `src/content/site.json`. For team videos, fill one of the two `videoShowcase.slots` entries with a public video path, approved name/role, poster and WebVTT captions file. Do not use generated people, stock photos as club imagery, or media without permission for publication. Keep private originals outside the public repository. Do not add made-up reviews to fill the optional testimonials section.

The production landing page is `/`. Compare the preserved first-screen concepts at `/hero-a` and `/hero-b`; both routes are marked `noindex`.

## Project structure

- `src/content/site.json` — editable Russian site content, meeting configuration, video placeholders and approved testimonials.
- `src/components/LandingHero.astro` — production landing hero; `HeroGlossy.astro` and `HeroCalm.astro` power the preserved A/B previews.
- `src/pages/` — landing page and concept previews.
- `src/layouts/` — shared document metadata and security policy.
- `src/styles/` — shared design tokens and base styles.
- `sources/` — materials supplied by the team; not published directly.
- `public/` — static files, crawler instructions and `llms.txt`.
- `ROADMAP.md` and `STATUS.md` — project direction and current state.

## Development

- Type and template checks: `npm run check`
- Static production build: `npm run build`
- Dependency advisory check: `npm run audit`
- Secret scanning hook: `pre-commit install`

The npm configuration disables package install scripts. Dependencies are pinned exactly in `package.json` and `package-lock.json`. Review lockfile changes and audit advisories before updating dependencies.

## Deployment

`npm run build` generates the static site in `dist/`. A preview can be deployed to a static host for review. Before public launch, confirm the meeting and external application form, legal/privacy wording, domain and host ownership, MFA and host security headers. `public/robots.txt` blocks indexing during review; enable indexing only after the launch checklist is complete. Do not add analytics, third-party video embeds or file uploads without reviewing their privacy and security impact.

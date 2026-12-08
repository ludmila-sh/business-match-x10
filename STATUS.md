# Status

Updated: 2026-12-06

## Works end-to-end

- Astro static site has the main landing, two first-screen concepts and a privacy-policy draft.
- The main page now follows the meeting decisions: concise first screen, club explanation, optional team-video cards, audience, methodology, values, gallery placeholder and a final application section.
- The public page no longer states the participation price or shows unconfirmed project counts. The hero uses a navy-and-gold background instead of a stock photo.
- The external application CTA stays inactive until the team supplies a verified HTTPS URL. The application is reviewed by organizers and is not automatic acceptance.
- `robots.txt` still blocks indexing during review. The domain, hosting provider and public contacts are not confirmed.

## Verified

- `npm run check`: 0 errors, warnings or hints.
- `npm run build`: succeeded; generated all four static routes.
- `npm run audit`: 0 known vulnerabilities reported by the npm registry at this check. This covers package advisories, not the site's whole security posture.
- Astro content schema rejects non-HTTPS contact/registration links and invalid meeting dates/times.
- npm install scripts are disabled in `.npmrc`; dependencies are pinned exactly and locked.

## Not done / blockers to publication

- Need current meeting date/time/place and verified application URL; Telegram and phone contacts are also empty.
- Real photos and approved team videos are not in the repository. Video cards are intentionally placeholders; collect permission for each publication.
- `/privacy` is explicitly a draft, not an approved legal policy. Identify the personal-data operator and get the notice and external-form consent reviewed by a Belarusian lawyer.
- Need permanent domain, hosting, named account owners and MFA.
- The future non-technical editor is unknown; no CMS/admin has been selected or built. Test the file-based update workflow before deciding.
- Do not publish old project/participant counts until definitions and current values are reconfirmed.
- Before public launch: set host-level security headers, verify the form provider and privacy notice, review the deployed page and enable indexing only when ready.

## Next

Run the check and build against the current changes; then review the preview on mobile and desktop. See `ROADMAP.md` for launch blockers and the staged photo/video and editing plans.

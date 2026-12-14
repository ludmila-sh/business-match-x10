# Roadmap

## Product direction

Бизнес Мэтч brings entrepreneurs, specialists and practitioners together in Minsk to find ways to help one another and build joint projects. The landing page's main action is «Оставить заявку на ближайшую встречу»; organizers contact applicants, so an application is not automatic acceptance. The opening question is «Как я могу помочь тебе зарабатывать больше?». The closing line is «От действий к совместным результатам!».

The desired participant mix is 10–15 self-employed people, sole proprietors or employed specialists; 5–7 small-business owners; 5–7 medium-business owners; and 2–5 large-business owners. This is a long-term planning target, not a selection rule. Today's mix, mostly specialists, sole proprietors and employed people, is acceptable.

The public site must not state whether participation is free or paid. Do not invent testimonials, participant profiles, dates or results. The site does not include articles, a project calculator, an admin panel, a custom application form or file upload in this MVP.

## Current state

The Astro site remains static. Editable content lives in `src/content/site.json`. The hero shows three portraits in order: Andrey and Zhanna, Andrey, then Zhanna. During development the flip shows clearly marked draft copy; production shows the flip only for entries with a biography. The application button temporarily opens the existing Google Form. The form URL is reusable and the site publishes no meeting date.

The first release omits the privacy page and its links. Add the approved policy in the next iteration. Keep `transcript.md` and the original portraits local and out of Git. The optimized WebP portraits are the assets required by the deployed site.

## Stage 1 — Finish the prototype (about 1–2 hours)

- [x] Record the product decisions in `AGENTS.md` and this roadmap.
- [x] Reshape the home page: approved main question, restrained navy-and-gold style, explanation, people, audience, method, values and a final application section.
- [x] Keep testimonials optional and hide the block while it has no approved stories.
- [x] Reserve two team-video cards without invented people or third-party embeds.
- [x] Remove price/free claims and unverified project statistics from public copy.
- [x] Keep meeting, contacts, copy, video slots and testimonials in content data, separate from layout.
- [x] Run the production build and content/type checks; no errors, warnings or hints. The latest build generated four static routes.
- [ ] Review the landing page on a phone-sized and desktop viewport.
- [ ] Ask the team to review wording and visual direction before public launch.

Risk: low for static copy and layout changes; medium for publication because the dates, contacts, application form and legal materials are not yet confirmed.

## Stage 2 — Public MVP launch (before publishing)

- [ ] For the policy iteration, confirm the operator details, contact for privacy requests, data fields and purpose, legal basis, retention and deletion process, service providers, countries of storage/access and effective date. Verify the host's logs and cookie settings.
- [ ] Verify the actual external form from a visitor's point of view. Confirm where responses go, that responses are private, and that the organizer receives a test submission. Show the privacy information before submission and verify how the chosen legal basis is recorded, including the consent version if used.
- [ ] Confirm permission to publish all three team photos. Publish only verified claims, approved biographies and working links.
- [ ] On staging, check desktop and mobile layouts, keyboard navigation, reduced motion, and the states with and without a meeting/application link. Verify HTTPS, response headers, deploy rollback, and final indexing settings. Run the production build and dependency audit before release.
- [ ] Verify the reusable form and its current wording from a logged-out session. Keep event dates in the organizers' announcement and form while the universal link is in use.
- [ ] Confirm which team contact, if any, should be public. Do not publish a personal phone number without permission.
- [ ] Identify the personal-data operator. Have the privacy notice and form consent reviewed by a Belarusian lawyer. Keep application-data consent separate from permission to publish photos/videos; never treat a button click as either consent.
- [ ] Confirm the external form owner, access roles, MFA, storage location and retention. The website must not proxy, log or store application data.
- [ ] Get the confirmed domain and hosting details from the deployment owner. Share repository access and the Astro build command and output directory.
- [ ] Configure HTTPS and host-level security headers, including a content policy, frame restrictions and content-type protection. Check the current CSP against the built site and any approved embeds.
- [ ] In the next iteration, add the approved privacy page and a clear link near the external form.
- [ ] Check the host's public indexing settings. Keep `robots.txt` closed during review and enable indexing only after the launch checklist is complete.
- [ ] Check mobile and desktop layout, keyboard access, external links, metadata and meeting details on the deployed preview.

Risk: medium. Most work is configuration, but the form provider, privacy/legal setup and domain/hosting accounts determine the real exposure and resilience. The CTA itself is not a site access credential; the form, hosting and domain accounts need protection.

## Stage 3 — Add approved photos, videos and reviews

- [ ] After launch, collect one verified collaboration story: what the participant brought, whom they met, what they did together, and what can be verified. Obtain approval for the final copy, attribution and any assets.
- [ ] Present the first story as a featured participant quote with a concrete result. Add a short video testimonial alongside it if a consent-cleared recording and captions are available. Start with one story and expand when more are approved. Keep these additions optional for the first release.

- [ ] Collect written permissions that cover the intended use and publication channels. Give people a practical way to opt out of photography/video at meetings; do not make public-image consent a condition for submitting an application.
- [ ] Select real meeting photos and team recordings. Start with two short team videos; each person can explain their role and what the club has given them, once the team agrees the prompts and review process.
- [ ] Store optimized public copies in `public/media/`, reference them through `gallery.images` and `videoShowcase.slots` in `src/content/site.json`, and keep original/private files outside the public repository. Add WebVTT captions for video and meaningful alternative text for photos.
- [ ] Add only approved reviews to the optional `testimonials` data; otherwise keep that section hidden.
- [ ] Revisit the two-card presentation after the real clips exist. Prefer native video controls or a privacy-reviewed, consent-aware hosting service; do not add autoplay audio or an unapproved third-party player.

Risk: medium because the permission scope, storage provider and third-party media choice affect personal data and privacy.

## Stage 4 — Make routine editing easier

- [ ] Observe a non-technical teammate updating a meeting date, form URL, copy and gallery content using the current data-file workflow.
- [ ] Based on that test, choose a hosted CMS or visual editor only if manual updates are a real bottleneck. Keep the public site static if possible; grant editors only the access they need and use MFA.
- [ ] If adding uploads later, first design authenticated roles, upload limits, server-side file checks and image/video re-encoding, safe storage, backups, deletion/retention and audit logs. Never trust browser-provided filenames or MIME types, and never serve uploaded originals as executable content.

Risk: high for a custom upload/admin backend; keep it out of the MVP until there is an owner, a documented workflow and a security review.

## Open decisions and launch blockers

- Next meeting details and verified application URL.
- Data operator, final privacy notice, consent wording and external form storage/retention.
- Domain, host and account owners.
- Public contact details.
- Approved real photos, video permissions and team video recording process.
- Future non-technical editor and whether a CMS is needed after a hands-on update trial.
- Which participant/project metrics are current and safe to publish; do not reuse old counts without reconfirmation.
- Whether analytics are needed; default is none until purpose and legal requirements are agreed.

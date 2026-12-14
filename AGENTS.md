@PERSONAL.md

# Project

Landing site for **Бизнес Мэтч** («Клуб успешных коллабораций»): a community in Minsk where entrepreneurs, specialists and practitioners meet to find ways to help one another and build joint projects. The site invites people to leave an application for an upcoming meeting; organizers follow up, so an application is not automatic acceptance.

Goal: publish a clear, calm MVP quickly. The primary action is to leave an application for the next meeting. The opening idea is «Как я могу помочь тебе зарабатывать больше?». Explain the club and its approach in short, separate sections; close with «От действий к совместным результатам!».

The long-term target participant mix is 10–15 self-employed people, sole proprietors or employed specialists; 5–7 small-business owners; 5–7 medium-business owners; and 2–5 large-business owners. This is a planning target, not an admission rule or a promise about any particular meeting. The current mix, with many specialists and sole proprietors, is acceptable.

The future site editor is unknown. For MVP, do not build an admin panel or spend time selecting a CMS. Keep page content separate from layout so a CMS or visual editing workflow can be added later without rebuilding the landing page. See `ROADMAP.md`.

The repo name "X10" refers to the Russian business community X10: Бизнес Мэтч was created separately from it but is loosely related. Do not use "X10" on the site unless the team decides so.

## Sources

- `sources/philosophy.md` — values, cultural code, mission, strategy 2027–2030 (written by the project manager). The primary source for all texts.
- `sources/logo.jpg`, `sources/logo-removebg*.png` — current logo (raster only, small; no vector yet). `sources/flyer.jpg` — a meeting flyer (time, venue, season results).
- Real photos from past meetings exist at the manager's; not in the repo yet.
- Read `sources/` before writing any site text.

## Stack

- Static site, Russian only, mobile-first (traffic comes from Instagram/Telegram).
- Astro static site. MVP has no admin panel, server-side form, accounts or file upload. The application CTA may point to a team-approved external form over HTTPS; the site itself must not collect or store application data.
- All frequently edited content (meeting details, application URL, contacts, copy, approved stories and media references) lives in content/data files, never in markup. Keep media in a clearly organized folder and describe the future CMS migration path in `ROADMAP.md`.

## Structure

- `sources/` — raw materials from the team, not published as is.
- `docs/` — notes for humans.
- `credentials/` — local access files, not committed, the agent does not read them.
- `ROADMAP.md` — goal, milestones, open decisions. `STATUS.md` — current state, overwritten.

## Content rules

- Never invent facts, numbers, testimonials, names, dates, addresses or member profiles. Do not publish a fake review to fill a section. If a meeting, contact, registration link or approved story is missing, show a clear non-public preview placeholder or keep the related public block hidden.
- Tone: warm, supportive, plain; address the reader as «вы». No infobusiness hype, no income promises.
- Do not state whether participation is free or paid on the MVP site. Do not imply that submitting an application confirms attendance; organizers contact applicants.
- Keep the honest disclaimer on the site: the club does not promise anyone a ready business or guaranteed income; it takes responsibility for the quality of its method, organization and communication, while participants are responsible for their decisions, agreements and actions.
- Main CTA: «Оставить заявку на встречу». The first release uses the organizer's reusable Google Forms link without a prefilled date. Add the approved privacy notice in the next iteration.
- Keep the meeting transcript and original team photos local. Commit optimized portraits used by the site. Display biography placeholders only in local development.
- Terminology: «круг» = a group of ~10 people sitting together; «раунд» = a stage of the meeting. Do not mix them.
- Photos and videos of people only real and with permission covering the intended publication. Never use generated people, stock images or unlicensed external videos to represent club members or meetings. The team-video area may be shown as a clearly empty preview until approved recordings exist. Do not invent member names, roles or statements.
- Treat personal-data consent for an application and permission to publish a person's image/video as separate purposes. Never make clicking a CTA equal consent. Keep a link to the approved privacy notice near an external application link; do not publish the current draft as a final policy. Do not add a claim that applicants must agree to appear in photos.
- Decisions that affect later stages (stack, data storage, domain) are not made silently: record them in `ROADMAP.md` → Open decisions.

## Visual style

- Keep the brand anchors: logo, navy + gold, motto «От действий к совместным результатам!».
- Use them in a restrained, flat way: light background, navy/gold as accents, real photos, readable Cyrillic typography. No glossy 3D, lens flares, stock-like imagery or emoji headings.

## SEO / GEO (MVP)

- Semantic HTML, one `h1`, meaningful `title` and `meta description` with keywords: «бизнес мэтч минск», «нетворкинг для предпринимателей Минск», «бизнес-клуб Минск», «совместные проекты предпринимателей».
- Open Graph / Twitter Card, JSON-LD (`Organization`, `Event` from content files, `FAQPage`), `sitemap.xml`, `robots.txt`, `llms.txt`.
- Key facts (what, where, when, and for whom) stated in text, never only in images. Do not publish price/free-status. Images: optimized formats, meaningful `alt`, lazy-load except the hero image.

## Personal data

- The external application form may collect personal data under Belarusian law. Before public launch, identify the data operator and have the privacy notice and form consent reviewed by a Belarusian lawyer. The site should only link to the approved form and must not receive the data itself. Do not add a new data collection purpose, analytics or tracking without documenting it and checking legal requirements.

## Security and deployment

- Keep the MVP static and serverless. No secrets, private application data, consent records or access credentials in the repository.
- Validate external URLs as HTTPS. For links opening a new tab, use `rel="noopener noreferrer"`.
- Avoid third-party scripts and embedded players unless the team approves their privacy and security impact. Prefer native media hosted with the site once rights are cleared.
- Before production, configure HTTPS, security headers (including CSP, frame restrictions and content-type protection) at the hosting provider, enable MFA for domain/hosting/form accounts, and verify the external form link and privacy notice.
- Treat future uploads as a separate security project: authenticated roles, file type and size limits, server-side media processing, malware scanning where available, private originals, and safe public derivatives. Never make an upload folder executable or trust the filename/content type supplied by a browser.

## README

I do not write READMEs by hand: you maintain it following the structure already laid out in `README.md`. Rules:
- Write in English, briefly: a README is read to start the project quickly and understand what it does.
- Sections: one-sentence description, Quick start (install, run), Configuration, Usage (how to edit content), Project structure, Development (checks, hooks), Deployment. Delete an empty section, do not add extra ones.
- Update the README when the way to run, the configuration or the structure change. Do not duplicate what is in `ROADMAP.md` and `STATUS.md`.

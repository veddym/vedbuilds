# vedbuilds.dev — Plan

Personal portfolio for **Vedhanth Magesh Babu ("Ved")**: a one-page site for recruiters showing skills,
experience, projects, awards, education and (later) certifications. Mostly professional, ~20% fun.

## Setup
- Folder: `C:\Users\mmage\Desktop\vedbuilds` (separate from RetroGrade / ScoreTap)
- Next.js 16 + TypeScript + Tailwind 4. Static site, no backend, no database.
- GitHub: `veddym/vedbuilds` (private). Hosting: Vercel → `vedbuilds.vercel.app` until `vedbuilds.dev` is bought.
- **All content lives in `src/content/site.ts`.** Updating the site = editing that file.

## Look
- Background: **Midnight** (almost black with a purple tint, picked 2026-12-07) + twinkling stars +
  an occasional shooting star (canvas).
- Top bar shows the full name. Fonts: **Soft Serif** — Fraunces (headings, soft axis on) + Outfit (body).
- Rounded frosted-glass cards, lavender/purple glow that brightens on hover.
- Dark mode only, sections fade in on scroll.
- Clicking any card opens a centered popup (bottom sheet on phones). Close: ✕, Esc, click outside.
- Respects "reduce motion": stars and sparkle stand still.

## Fun (picked)
- **Skill constellation**: skills are stars in 4 constellations (Engineering, Software, Leadership,
  Languages) joined by faint lines; click a star → popup with where the skill was used. Phone → glowing grid.
- **Cursor sparkle**: a few tiny fading sparkles follow the mouse (laptops only).

## Sections
Top bar · Hero · About · Skills (constellation) · Experience (timeline) · Projects · Awards ·
Education · Certifications (hidden until the first one is added) · Contact · Footer

## Privacy
- No phone number, ZIP code or street address anywhere. Location shown as "Pleasanton, CA" only.
- Email shown as a button, not plain text.
- Résumé button stays hidden until a phone-free résumé PDF is added (`public/resume.pdf`).

## Build steps (each: build → show locally → Ved reviews → push)
- [x] Step 0 — project (private GitHub repo still to be created by Ved)
- [x] Step 1 — starry background, styling, pick the purple
- [x] Step 2 — all sections with real content (wording approved 2026-12-07)
- [x] Step 3 — popups (approved 2026-12-07)
- [x] Step 4 — skill constellation + cursor sparkle (approved 2026-12-08)
- [x] Step 5 — phone layout, speed, link previews (approved 2026-12-08)
- [~] Step 6 — deploy to Vercel (repo public + imported 2026-12-08; live URL returned NOT_FOUND; vercel.json fix committed locally, waiting for Ved's review before pushing)

## Still to come from Ved
- Original sunset photo (current one is 64×64, used as a small round avatar)
- Phone-free résumé PDF
- Certifications (over winter break)
- Confirm: collision-detection bullet belongs to the V5 "High Stakes" team (3457Z)

## Notes for whoever works on this next
- Ved's laptop has Windows "reduce motion" on, so animations look still there. Add `?motion=on` to the URL to force them on.
- Pushing needs Ved's Terminal panel (GitHub sign-in popup). Ask before pushing; pushing to main deploys live.
- Link preview picture: `src/app/opengraph-image.tsx` (made from the words in site.ts, so it updates itself).
  Tab icon: `src/app/icon.svg`; iPhone home-screen icon: `src/app/apple-icon.tsx`.
  After deploying, paste the link into LinkedIn's Post Inspector (linkedin.com/post-inspector) to refresh LinkedIn's copy.
- `vercel.json` pins the Vercel settings (framework Next.js, `next build`, output `.next`) so a wrong
  dashboard setting can't break deploys. Added after vedbuilds.vercel.app showed NOT_FOUND on 2026-12-08
  even though a fresh clone of the repo builds fine.
- The repo is public (since 2026-12-08). Anything committed is visible to everyone — keep the privacy rules above.

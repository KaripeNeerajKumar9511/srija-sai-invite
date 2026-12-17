# Srija & Saikiran — bilingual engagement invitation

A Next.js App Router project built from your previous invitation package, with a single interactive opening screen and locally hosted assets.

## Run
Requires Node.js 20.9 or newer.
```bash
npm ci
npm run dev
```
Open http://localhost:3000. For production:
```bash
npm run verify
npm run build
npm start
```
You can import the extracted project into Vercel. No API keys or database are required.

## What changed
- The opening screen itself contains Telugu and English buttons; there is no separate language-selection page. The selected button starts the divine introduction, music and scroll animation. The gate remains until a guest actively selects a language.
- Change language again with the inline buttons on the main invitation or footer; date, venue, interactive messages, Calendar and share content update without replaying the introduction.
- The supplied Potti Sreeramulu OTF is embedded under `public/fonts/`. English Cinzel, Cormorant Garamond and Great Vibes font binaries are local too; their OFL licenses are bundled.
- Your two supplied WebP files are used byte-for-byte; Srija is on the left and speaks first. Saikiran is on the right. Both are displayed in matching dark portrait frames because the boy's supplied file has a solid black background. No faces were altered.
- Sunday, 27 December 2026, 12:00 PM IST; Our Home, Gopanpally; the exact supplied Google Maps short URL. Calendar assumes a 4:00 PM end time.
- All previous interactions are retained: divine opening, seal, scroll reveal, childhood conversation and sparkle, ring box, date reveal, countdown, blessings, sharing and music toggle.
- Previous package had missing background textures, garland, Ganesha artwork, preview art, and music. Local gradients, decorative Om glyph, and an original quiet chime loop replace those unavailable assets; the supplied thoranam, roll graphics, divine artwork, ring box, petals, and traditional ceremony art remain. The old venue image was removed; no photograph of your actual house has been supplied.
- The provided Potti Sreeramulu file is included as requested. Before public deployment, ensure permission to distribute the supplied font and images.

## Customize
Edit the `INVITE` English fields and `TE_INVITE` Telugu fields near the top of `public/invitation.html`, including the date, time and address. Modify the language dictionary in the second script for UI copy. Change `public/music/ambient.wav` and the audio tag if you have your own licensed music. The one route `app/route.js` serves the document as static HTML to keep its existing DOM animations intact.

## Verification
Run `npm run verify` to validate all local assets and inline JS syntax. The production build and Chromium browser checks were performed at 320, 390, 480 and desktop widths. Browser device emulation is not physical iOS/Android hardware testing; preview once on your own phone before publishing.

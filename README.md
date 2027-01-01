# OVI STYLE · the kit

Ovi Demetrian's shared parts for his apps: one place where each piece lives, by name, ready to drop into any app.

**How it works:** say *"put the **OVI STYLE BADGE** in **SOUND-IN-SPACE**"* or *"give **INSTAJAM** the **NEON GRID** with **HORIZON WAVES**"*, and the piece is taken from here, exactly as it is, and fitted into that app.

**See them all live:** https://ovidemetrian.github.io/Ovi-Style-/ · page parts: https://ovidemetrian.github.io/Ovi-Style-/pages.html · IUDC parts: https://ovidemetrian.github.io/Ovi-Style-/iudc.html · buttons: https://ovidemetrian.github.io/Ovi-Style-/rubber.html

---

## The parts

| Name | Folder | What it is | Lives in |
|---|---|---|---|
| **OVI STYLE BADGE** | `badge/` | Glass pill, top-right. Reads MADE BY OVI, slides to OVI STYLE 🫴, holds, slides back. Pull it: stretches and springs back. Tap: info page. | MAKE-IT-WAVE, SOUND-IN-SPACE |
| **INFO PAGE** | `info-page/` | The page the badge opens: what the app is, how to use it, how it was made, links, credit. Content goes in a small block inside each app. | every PWA |
| **RUBBER KEYS** | `rubber-keys/` | **The button standard, from Dec 31 2026.** Round rubber domes in a dark ring, set like a game pad: cherry red, yellow, dark blue, white symbol and word. They sink under the finger and the active one glows. Matching pills and slider. See it: `rubber.html` | LITTLE MELODY |
| **CANDY KEYS** | `candy-keys/` | Round glossy 3D buttons, 1px white frame, carved ivory symbols: folder with note (load), stop, play, head turning. Colours left to right: dark green, cherry red, yellow, dark blue. Active one glows. | SOUND-IN-SPACE |
| **MIXER FADER** | `mixer-fader/` | Mixing-desk volume fader: dark groove, amber fill, brushed-silver cap with grip lines. Horizontal or vertical. | SOUND-IN-SPACE |
| **NEON GRID** | `backgrounds/neon-grid.*` | The Director's Desk space: endless icy tiles rolling toward you, mirrored ceiling, glowing horizon. | DIRECTORS-DESK, SOUND-IN-SPACE |
| **NEON GRID · SOFT HORIZON** | `backgrounds/neon-grid-soft.*` | The NEON GRID as finished in MAKE-IT-WAVE: lanes running right down to the horizon across the whole width, muted grey-blue lines, and floor and sky melting into one smooth bell of light, no line or dark band. Optional HAZE version. Demo: `backgrounds/neon-grid-soft.html`. | MAKE-IT-WAVE |
| **TRICOLOR LAVA** | `backgrounds/tricolor-lava.js` | The Romanian lava lamp: red, yellow and blue blobs melting into each other. Can pulse with the bass. | MAKE-IT-WAVE |
| **WARM-COOL LAVA** | `backgrounds/warm-cool-lava.css` | The common background: amber on the left into navy on the right, slow lava lamp, rays, sparkles. | CARD, PORTFOLIO |
| **MILKDROP** | `backgrounds/milkdrop/` | The Winamp classic: colourful fractal shapes swirling with the music, a new random preset every 25 seconds. Loads only when switched on (about 850 KB). Butterchurn by Jordan Berg (MIT); presets by their original MilkDrop authors. | MAKE-IT-WAVE |
| **HORIZON WAVES** | `waves/` | Four neon waves pinned at both edges, swelling around the middle, each following its own part of the music. Red, yellow, blue, green. | SOUND-IN-SPACE |
| **OVI STYLE THEME** | `audio/ovi-style-theme.mp3` | The kit's own song, Remix Bagă by Ovi Demetrian. Plays on the kit page; the waves and MilkDrop follow it. | the kit |
| **PAGE STAGE** | `pages/page-stage.*` | The fixed square: page to page with BACK · MADE BY OVI · NEXT glass arrow keys, swipe and arrow keys; wraps round both ways. | PORTFOLIO |
| **NETSCAPE WINDOW** | `pages/netscape-window.*` | The NoEscape Navigator frame: blue title bar, Windows buttons that refuse to close (shake / NO ESCAPE glitch), Reload · Home · Map, Location line, page counter, throbber. | PORTFOLIO |
| **DOOR NUMBERS** | `pages/door-numbers.*` | Spaced-out label over the title ("DOOR 04") and the big outlined page number, tinted by the page colour. | PORTFOLIO |
| **GLASS ARROW LINKS** | `pages/glass-links.*` | Links as glass tags with a pointed right edge, glowing text, slow sway. | PORTFOLIO |
| **ASK-AN-AI CHIPS** | `pages/ask-ai.*` | Opens Claude, ChatGPT, Perplexity or Gemini with the question already typed, plus a copy chip. | PORTFOLIO |
| **CHAT SCRIPT** | `pages/chat-script.css` | The Möbius Bar room: flickering neon line, dialogue with coloured speaker names, purple light and spinning rays. | PORTFOLIO |
| **STICKERS** | `pages/stickers.css` | Bumper stickers: tilted strips in yellow, white and red. | PORTFOLIO |
| **AI BRIEFING BOX** | `pages/briefing.css` | Dark terminal panel in monospace, scrolls inside the page. | PORTFOLIO |
| **PORTAL CLOCK** | `pages/portal-clock.css` | The Future Past Portal: spinning red / yellow / blue vortex, clock hands running backwards; tap to warp. | PORTFOLIO |
| **TRICOLOR TITLE + PILL** | `pages/tricolor.css` | Text in red into yellow into blue, the big closing line, the gradient pill button. | PORTFOLIO |
| **FONTS** | `fonts/` | Space Grotesk and JetBrains Mono, the portfolio's typefaces (SIL Open Font License). Shared tokens in `pages/tokens.css`. | PORTFOLIO |
| **SYNTHIOSIS SEAL** | `synthiosis-seal/` | The master seal, drawn in clean vector, with the settled wording in the ring: *If you don't struggle with a thought, the thought is not yours.* `synthiosis-seal.svg` (still, any size), `synthiosis-seal-live.svg` (ring, rays and light moving), `synthiosis-seal-8192.png` (print and TV), `synthiosis-chip-4608.jpg` (the seal on the concept chip). Design by Ovi Demetrian. | SYNTHIOSIS |
| **IUDC SEAL** | `iudc/` | The proof tag beside every action: ✓ confirmed only when the gear reads it back; otherwise sent · not verified, simulated, differs, no connector, ✗ refused. | DIRECTORS-DESK |
| **IUDC HEALTH LIGHTS** | `iudc/` | One lamp per connector: green breathes, amber blinks, red holds, dark = no connector yet. | DIRECTORS-DESK |
| **HUMAN KEYS** | `iudc/` | HUSH, BLACKOUT, FADE TO BLACK: red outline, HUMAN ONLY, tap to engage, hold to release. No code can press them. | DIRECTORS-DESK |
| **BAND SPLIT + 3D** | `audio/band-split.js` | A song split into four bands (250 / 900 / 3,500 Hz), each its own 3D source around the listener, with left/right ear meters. | SOUND-IN-SPACE |
| **LOUDNESS STAGE** | `audio/loudness.js` | Compressor + makeup + limiter: full sound on a phone, never clips. About 17 dB louder in SOUND-IN-SPACE. | SOUND-IN-SPACE |
| **PHOTOS** | `photos/` | The broadcast room (video wall, seating, production desk, cameras, wiring), the signed CD and the business card. Untouched copies in `original/`, improved ones in `better/`. | PORTFOLIO, résumés |

Each folder has the file(s) and, where it needs markup, a `snippet.html` to paste.

## House rules

See [RULES.md](RULES.md): the way every app is built and credited.

## Adding a new part

When something in one app turns out well (*"I like this, keep it"*), it gets copied here under its own name, with a line in the table above. The app keeps working on its own copy; the kit holds the master.

---

Design by **Ovi Demetrian** · Media Content Delivery LLC, Phoenix · built with Claude

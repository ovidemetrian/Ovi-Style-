# House rules · how every Ovi app is built

**Home**
- Every app lives on GitHub Pages, one repo per app, and installs from the home screen as a PWA (manifest + service worker).
- When a new repo is made, it gets its About line ready to paste.

**Shape**
- A fixed square stage that looks the same on a phone and a computer. Pages move page to page, not reflowing with no logic.
- Graphics are vector (SVG): logos, seals, icons, interface art. Sharp from phone to TV.
- Square (1:1) PNG cards when a picture is needed, in lively red, yellow and blue.

**Look**
- Buttons: **RUBBER KEYS**, for every app from now on (`rubber-keys/`). Round rubber domes in a dark ring, white symbol and word; they sink under the finger and the active one glows. Exact colours, light / main / dark: cherry red `#a51c35 / #74091c / #4d0511`, yellow `#ffd05e / #f0a51a / #d97a06`, dark blue `#2149b4 / #0d2a78 / #071a50`. Smaller buttons are the matching rubber pills. (CANDY KEYS, the glossy version, stays where it is already used.)
- Backgrounds from the kit: WARM-COOL LAVA (the common one), NEON GRID (serious / Director's Desk) and NEON GRID · SOFT HORIZON (its finished version, matched to Ovi's reference), TRICOLOR LAVA (Romanian), MILKDROP (the Winamp classic, with music).

**Credit**
- The badge reads MADE BY OVI (OVI STYLE BADGE). Tapping it opens the app's INFO PAGE: what it is and how it was made.
- Credits lead with **Design by Ovi Demetrian**. The honest "built with Claude" stays, small, in the footer, README or info page. Never the word "invention".
- GGI and Ten Laws work stays vendor-neutral: credit Ovi only, no AI names.

**Words in public**
- Professional, UI/UX-focused, not playful about Ovi himself.
- Things not yet built are written forward, as **Next**, never as a list of limits, and never claimed as done.

**Working**
- Nothing is deleted (files, repos) without asking first.
- Ovi never edits code himself: changes are made and pushed for him.

/* NEON GRID · SOFT HORIZON: the NEON GRID as finished in MAKE-IT-WAVE (version 36), matched to Ovi's reference picture.
   The same endless floor of tiles rolling toward you with a mirrored ceiling, but the lanes run right down to the horizon
   across the whole width, the lines are a muted grey-blue, and floor and sky melt into one smooth bell of light,
   with no line, no dark band and no stripes. The original NEON GRID (neon-grid.js) stays in the kit as it was.

   HOW TO USE
   <div class="ovi-space" aria-hidden="true"><canvas></canvas></div>
   <link rel="stylesheet" href="neon-grid-soft.css">  <script src="neon-grid-soft.js" defer></script>
   Optional: give any element data-horizon and the horizon runs through its centre.
   Optional: data-haze on .ovi-space for the HAZE version (the lanes melt into a fuller glow before the horizon).
   Other drawings can ride on it: set window.OVI_GRID_OVERLAY = function(ctx, W, H, horizonY, ms){ ... } (device pixels). */
(function () {
  "use strict";
  var wrap = document.querySelector(".ovi-space"); if (!wrap) return;
  var cv = wrap.querySelector("canvas"), gx = cv.getContext("2d", { alpha: false }), haze = wrap.hasAttribute("data-haze");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, W = 0, H = 0, HZ = 0, st = {};
  function fit() {
    var d = Math.min(2, devicePixelRatio || 1); W = Math.round(innerWidth * d); H = Math.round(innerHeight * d);
    var a = document.querySelector("[data-horizon]"), r = a ? a.getBoundingClientRect() : null;
    HZ = Math.round((r && r.height ? r.top + r.height / 2 : innerHeight / 2) * d);
    cv.width = W; cv.height = H;
  }
  function neonGrid(cx, w, h, t, hz, haze, st) {
    const s = Math.min(w, h) / 760, lw = Math.min(w, h) / 345;   // tile size from the kit; lines drawn as heavy as the kit's on a phone screen
    const g0 = cx.createLinearGradient(0, 0, 0, h); g0.addColorStop(0, "#000"); g0.addColorStop(.58, "#02040c"); g0.addColorStop(1, "#000");
    cx.globalCompositeOperation = "source-over"; cx.fillStyle = g0; cx.fillRect(0, 0, w, h);
    const ox = w / 2, deep = Math.max(h - hz, hz); if (deep < 8) return;
    const f = deep, sq = 91 * s / deep, ph = (t * 1000 / 2600) % 1;
    const F = deep * .42, cut = deep * .06, fz = dy => { if (!haze) return 1; const x = Math.max(0, Math.min(1, (Math.abs(dy) - cut) / (F - cut))); return x * x * (3 - 2 * x); };
    const col = a => `rgba(150,195,215,${Math.min(1, a * .62).toFixed(3)})`;   // the lines' colour and strength, matched to Ovi's reference picture
    // the lanes toward the vanishing point: in HAZE they fade out along their length as they near the horizon
    const lane = (a, dir) => { if (!haze) return col(a); const g = cx.createLinearGradient(0, hz, 0, hz + dir * F);
      for (let k = 0; k <= 6; k++) { const p = k / 6; g.addColorStop(p, col(a * fz(p * F))); } return g; };
    cx.lineWidth = lw;
    const dn = lane(.34 * 1.7, 1), up = lane(.34 * 1.7 * .6, -1);
    // enough lanes to reach right down to the horizon across the whole width, so the floor and sky meet everywhere,
    // with no empty wedges at the sides; drawn as one path per side, so it stays quick
    // the lanes never move, so they are drawn once and kept, and each frame only copies them (drawing thousands of lines
    // every frame froze the phone)
    const key = w + "x" + h + "@" + Math.round(hz / 6) + (haze ? "h" : "f");   // rebuilt only when the horizon moves a few pixels, so dragging stays smooth
    let LC = st.laneCache;
    if (!LC || LC.key !== key) {
      const c = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(w, h) : Object.assign(document.createElement("canvas"), { width: w, height: h });
      const lx = c.getContext("2d"); lx.lineWidth = lw;
      const ldn = haze ? (() => { const g = lx.createLinearGradient(0, hz, 0, hz + F); for (let k = 0; k <= 6; k++) g.addColorStop(k / 6, col(.34 * 1.7 * fz(k / 6 * F))); return g; })() : dn;
      const lup = haze ? (() => { const g = lx.createLinearGradient(0, hz, 0, hz - F); for (let k = 0; k <= 6; k++) g.addColorStop(k / 6, col(.34 * 1.7 * .6 * fz(k / 6 * F))); return g; })() : up;
      const K = Math.min(4000, Math.ceil(w / 2 / sq));
      const pd = new Path2D(), pu = new Path2D();
      for (let k = -K; k <= K; k++) { const X = k * sq, ex = ox + f * X / .5, ey = hz + f / .5;
        pd.moveTo(ox, hz); pd.lineTo(ex, ey); pu.moveTo(ox, hz); pu.lineTo(ex, 2 * hz - ey); }
      lx.strokeStyle = ldn; lx.stroke(pd); lx.strokeStyle = lup; lx.stroke(pu);
      LC = st.laneCache = { key, c };
    }
    cx.drawImage(LC.c, 0, 0);
    // the cross lines rolling toward you
    for (let n = 0; n < 400; n++) {
      const Z = 1 + (n - ph) * sq; if (Z <= .05) continue; const y = hz + f / Z; if (y > h + 2 && 2 * hz - y < -2) continue; if (y - hz < .7 * s) break;
      const q = Math.min(1, (y - hz) / (55 * s)), a = Math.min(.5, (y - hz) / deep * 1.2) * 1.7 * fz(y - hz) * q * q; if (a < .004) continue;   // the cross lines thin out into the haze, so no stripes stack up at the horizon
      cx.strokeStyle = col(a); cx.beginPath(); cx.moveTo(0, y); cx.lineTo(w, y); cx.stroke();
      cx.strokeStyle = col(a * .6); cx.beginPath(); cx.moveTo(0, 2 * hz - y); cx.lineTo(w, 2 * hz - y); cx.stroke();
    }
    // the horizon glows: pale light where floor and sky meet (wider and softer in HAZE), and the bright line itself
    const d = Math.min(deep, (haze ? 190 : 70) * s), gd = cx.createLinearGradient(0, hz, 0, hz + d), gu = cx.createLinearGradient(0, hz, 0, hz - d);
    const hk = haze ? 1.45 : 1;   // HAZE: a fuller glow fills the space the lanes leave
    [gd, gu].forEach(g => { g.addColorStop(0, `rgba(225,244,255,${.42 * hk})`); g.addColorStop(.22, `rgba(160,220,255,${.16 * hk})`); g.addColorStop(.6, `rgba(90,170,255,${.05 * hk})`); g.addColorStop(1, "rgba(0,0,0,0)"); });
    cx.fillStyle = gd; cx.fillRect(0, hz, w, d); cx.fillStyle = gu; cx.fillRect(0, hz - d, w, d);
    // where the two hazes meet: one soft, bright glow, so floor and sky melt together far away, with no line or dark band between
    const m = 70 * s, gm = cx.createLinearGradient(0, hz - m, 0, hz + m);
    for (let k = 0; k <= 20; k++) { const p = k / 20, z = (p - .5) * 6; gm.addColorStop(p, `rgba(165,222,250,${(.95 * Math.exp(-z * z / 2)).toFixed(3)})`); }   // a smooth bell, no flat edges
    cx.fillStyle = gm; cx.fillRect(0, hz - m, w, 2 * m);
  }
  function tick(ms) {
    neonGrid(gx, W, H, still ? 0 : ms / 1000, HZ, haze, st);
    if (typeof window.OVI_GRID_OVERLAY === "function") window.OVI_GRID_OVERLAY(gx, W, H, HZ, ms);
    requestAnimationFrame(tick);
  }
  fit(); addEventListener("resize", fit); requestAnimationFrame(tick);
})();

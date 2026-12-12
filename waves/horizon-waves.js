/* HORIZON WAVES: four neon waves across the screen, pinned at both edges (each starts from one point at the left
   and the right), swelling around the middle. Each wave follows its own part of the music, rising fast on a hit
   and falling slowly, like a meter. Colours: red, yellow, blue, green (the A B C D sources of SOUND-IN-SPACE).
   Thin white-hot core inside each wave, like a neon tube. Used in: SOUND-IN-SPACE.

   HOW TO USE
   1. a full-screen canvas:  <canvas class="ovi-waves"></canvas>  (position:fixed; inset:0; pointer-events:none)
      The waves run along the centre of any element marked data-horizon (or mid-screen).
      No canvas? If neon-grid.js is on the page, the waves draw on the grid's horizon instead.
   2. feed it levels every frame, 0..1 per wave, left ear and right ear:
        window.OVI_WAVES = { on: true, levels: function(){ return [[L,R],[L,R],[L,R],[L,R]]; },
                             centres: function(){ return [.3,.7,.3,.7]; } }   // optional: where each source sits, 0 = left, 1 = right
      With Web Audio: put an AnalyserNode on each band and pass its RMS (see audio/band-split.js).
   3. <script src="horizon-waves.js" defer></script> */
(function () {
  "use strict";
  var COLS = [[255, 85, 110], [255, 205, 55], [85, 150, 255], [70, 235, 140]];
  var amp = 0, envL = [0, 0, 0, 0], envR = [0, 0, 0, 0];
  function drawWaves(gx, W, H, hz, ms) {
    var src = window.OVI_WAVES || {}, on = !!src.on;
    amp += ((on ? 1 : 0) - amp) * .06; if (amp < .004) return;
    var lv = (on && src.levels) ? src.levels() : [[0, 0], [0, 0], [0, 0], [0, 0]], cen = src.centres ? src.centres() : [.4, .6, .45, .55];
    for (var c = 0; c < 4; c++) {
      var tL = Math.min(1, lv[c][0] || 0), tR = Math.min(1, lv[c][1] || 0);
      envL[c] += (tL - envL[c]) * (tL > envL[c] ? .26 : .05); envR[c] += (tR - envR[c]) * (tR > envR[c] ? .26 : .05);
    }
    var t = ms / 1000, Amax = Math.min(175, H * .28);
    gx.save(); gx.lineCap = "round";
    for (var c = 0; c < 4; c++) {
      var e = Math.max(envL[c], envR[c]), col = COLS[c], k1 = (2 * Math.PI) / (W * (.55 + c * .17)), k2 = (2 * Math.PI) / (W * (.23 + c * .05)),
          s1 = (.7 + c * .25) * (1 + e * .35), s2 = (1.2 - c * .2) * (1 + e * .35), ph = c * 2.1, cx = .5 + (cen[c] - .5) * .45, pts = [];
      var lw = 2.2, al = Math.min(1, amp * 1.6);
      gx.lineWidth = lw; gx.strokeStyle = "rgba(" + col + "," + al.toFixed(3) + ")"; gx.shadowColor = "rgba(" + col + ",1)"; gx.shadowBlur = 12 + 8 * e;
      gx.beginPath();
      for (var x = 0; x <= W; x += 3) {
        var u = x / W, side = .5 - .5 * Math.cos(Math.PI * u), lev = envL[c] + (envR[c] - envL[c]) * side,
            pin = Math.pow(Math.sin(Math.PI * u), 1.3), g = Math.exp(-Math.pow((u - cx) / .22, 2)),
            A = Amax * amp * (.1 + .9 * Math.pow(lev, .8)) * pin * (.45 + .55 * g),
            y = hz + A * (.75 * Math.sin(x * k1 + t * s1 + ph) + .25 * Math.sin(x * k2 - t * s2 + ph * 1.7));
        if (x === 0) gx.moveTo(x, y); else gx.lineTo(x, y); pts.push(y);
      }
      gx.stroke();
      gx.shadowBlur = 0; gx.lineWidth = .9; gx.strokeStyle = "rgba(255,255,255," + (.55 * al).toFixed(3) + ")";   // the white-hot core
      gx.beginPath(); for (var i = 0; i < pts.length; i++) { var xx = Math.min(W, i * 3); if (i === 0) gx.moveTo(xx, pts[i]); else gx.lineTo(xx, pts[i]); } gx.stroke();
    }
    gx.restore();
  }
  // with its own canvas it draws anywhere (on any background); without one it rides on the neon grid's horizon
  var cv = document.querySelector("canvas.ovi-waves");
  if (!cv) { if (document.querySelector(".ovi-space")) window.OVI_GRID_OVERLAY = drawWaves; return; }
  var gx = cv.getContext("2d");
  function tick(ms) {
    var D = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    if (cv.width !== W * D || cv.height !== H * D) { cv.width = W * D; cv.height = H * D; }
    var hEl = document.querySelector("[data-horizon]"), r = hEl ? hEl.getBoundingClientRect() : null, hz = r && r.height ? r.top + r.height / 2 : H / 2;
    gx.setTransform(D, 0, 0, D, 0, 0); gx.clearRect(0, 0, W, H); drawWaves(gx, W, H, hz, ms); requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

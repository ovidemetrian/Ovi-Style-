/* MILKDROP: the Winamp classic, the look from MAKE-IT-WAVE. Colourful fractal shapes that swirl with the music
   and melt into a new random preset every 25 seconds. Butterchurn by Jordan Berg (MIT), a web version of
   Ryan Geiss's MilkDrop; presets by their original MilkDrop authors (see the LICENSE files here).
   The two big files (about 850 KB) load only when MILKDROP is switched on.

   HOW TO USE
   <canvas class="ovi-milkdrop" aria-hidden="true"></canvas>   (full screen, behind everything)
   <style>.ovi-milkdrop{position:fixed;inset:0;width:100%;height:100%;z-index:0}</style>
   <script src="backgrounds/milkdrop/milkdrop.js"></script>
   OviMilkdrop.start(audioContext, sourceNode)   // sourceNode = the music (any Web Audio node)
   OviMilkdrop.stop()                            // stops drawing (keeps it loaded) */
(function () {
  "use strict";
  var me = document.currentScript, BASE = me ? me.src.replace(/[^/]*$/, "") : "backgrounds/milkdrop/";
  var cv = null, viz = null, presets = null, names = [], loading = null, timer = 0, raf = 0, err = 0, drive = null, hooked = null;
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = BASE + src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function size() { if (!cv) return; var r = cv.getBoundingClientRect(); cv.width = r.width | 0; cv.height = r.height | 0; if (viz) viz.setRendererSize(cv.width, cv.height); }
  function next(blend) { if (!viz) return; for (var t = 0; t < 5; t++) { try { viz.loadPreset(presets[names[Math.random() * names.length | 0]], blend); return; } catch (e) {} } }
  function frame() { raf = requestAnimationFrame(frame); try { viz.render(); err = 0; } catch (e) { if (++err > 3) { next(0); err = 0; } } }
  function start(ctx, src) {
    cv = cv || document.querySelector("canvas.ovi-milkdrop"); if (!cv) return Promise.resolve(false);
    loading = loading || (window.butterchurn ? Promise.resolve() : load("butterchurn.min.js")).then(function () {
      return window.butterchurnPresets ? null : load("butterchurnPresets.min.js");
    });
    return loading.then(function () {
      if (!viz) {
        var bc = window.butterchurn.default || window.butterchurn, pk = window.butterchurnPresets.default || window.butterchurnPresets;
        presets = pk.getPresets(); names = Object.keys(presets); size();
        viz = bc.createVisualizer(ctx, cv, { width: cv.width, height: cv.height, pixelRatio: Math.min(devicePixelRatio || 1, 1.5) });
        next(0); addEventListener("resize", size);
      }
      if (src && hooked !== src) {   // it hears the music through a booster and a limiter, so quiet songs still make it move
        var g = ctx.createGain(); g.gain.value = 3; drive = ctx.createDynamicsCompressor();
        drive.threshold.value = -24; drive.ratio.value = 6; drive.attack.value = .003; drive.release.value = .15;
        src.connect(g); g.connect(drive); viz.connectAudio(drive); hooked = src;
      }
      cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
      clearInterval(timer); timer = setInterval(function () { next(2.7); }, 25000);
      return true;
    }).catch(function () { loading = null; return false; });
  }
  function stop() { cancelAnimationFrame(raf); clearInterval(timer); }
  window.OviMilkdrop = { start: start, stop: stop, next: next };
})();

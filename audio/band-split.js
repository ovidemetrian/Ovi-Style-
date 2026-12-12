/* BAND SPLIT + 3D: one song split into four bands, each its own source in 3D around the listener.
   Linkwitz-Riley crossovers at 250, 900 and 3,500 Hz: A bass, B low-mids, C high-mids, D highs.
   Each band goes through its own HRTF panner. Each band also gets a left-ear and right-ear meter for HORIZON WAVES.
   Used in: SOUND-IN-SPACE.

   USE
   var rig = OviBands.build(audioCtx, audioBuffer, destinationNode);
   rig.start();  rig.stop();
   rig.place(i, x, z)        // move band i: x left(-)/right(+), z front(-)/back(+), in metres; head at 0,0
   rig.levels()              // [[L,R] x4], 0..1-ish RMS per ear, after the 3D panner: feed to HORIZON WAVES
   Note: Web Audio reads lowpass/highpass Q in dB. -3.01 dB = Butterworth, so two in a row = a true Linkwitz-Riley. */
(function () {
  "use strict";
  var XO = [250, 900, 3500];
  function build(ctx, buffer, out) {
    var song = ctx.createBufferSource(); song.buffer = buffer; song.loop = true;
    function filt(type, f) { var b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = -3.0103; return b; }
    var bands = [0, 1, 2, 3].map(function (i) {
      var f = []; if (i > 0) f.push(filt("highpass", XO[i - 1]), filt("highpass", XO[i - 1])); if (i < 3) f.push(filt("lowpass", XO[i]), filt("lowpass", XO[i]));
      for (var k = 0; k < f.length - 1; k++) f[k].connect(f[k + 1]);
      var gain = ctx.createGain(), p = ctx.createPanner();
      p.panningModel = "HRTF"; p.distanceModel = "inverse"; p.refDistance = 2.6; p.maxDistance = 18; p.rolloffFactor = 1;
      song.connect(f[0]); f[f.length - 1].connect(gain); gain.connect(p); p.connect(out);
      var sp = ctx.createChannelSplitter(2), aL = ctx.createAnalyser(), aR = ctx.createAnalyser(); aL.fftSize = aR.fftSize = 256;
      p.connect(sp); sp.connect(aL, 0); sp.connect(aR, 1);
      return { gain: gain, panner: p, aL: aL, aR: aR };
    });
    var buf = new Float32Array(256);
    function rms(a) { a.getFloatTimeDomainData(buf); var t = 0; for (var i = 0; i < buf.length; i++) t += buf[i] * buf[i]; return Math.sqrt(t / buf.length); }
    var peak = .02;
    return {
      start: function () { var now = ctx.currentTime; song.start(); bands.forEach(function (b) { b.gain.gain.setValueAtTime(0, now); b.gain.gain.linearRampToValueAtTime(.9, now + .05); }); },
      stop: function () { try { song.stop(); } catch (e) {} },
      place: function (i, x, z) { var p = bands[i].panner, n = ctx.currentTime; p.positionX.setTargetAtTime(x, n, .02); p.positionY.setTargetAtTime(0, n, .02); p.positionZ.setTargetAtTime(z, n, .02); },
      levels: function () {   // auto-scaled so the loudest ear reads about 1
        var lv = bands.map(function (b) { return [rms(b.aL), rms(b.aR)]; }), mx = 0;
        lv.forEach(function (v) { mx = Math.max(mx, v[0], v[1]); }); peak = Math.max(mx, peak * .997, .004);
        return lv.map(function (v) { return [v[0] / peak, v[1] / peak]; });
      },
      bands: bands
    };
  }
  window.OviBands = { build: build };
})();

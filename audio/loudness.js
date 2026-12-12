/* LOUDNESS STAGE: makes music sound full on a phone, like a broadcast chain, and never clips.
   Gentle compressor (-20 dB, 3.5:1), makeup gain, then a brick-wall limiter at -1.5 dB.
   In SOUND-IN-SPACE it took the output from about -27 dB to about -10 dB RMS with the same song (about 17 dB louder).

   USE
   var master = ctx.createGain();                 // your volume fader drives master.gain
   var outIn = OviLoudness.build(ctx, ctx.destination);
   master.connect(outIn);                         // everything -> master -> loudness -> speakers */
(function () {
  "use strict";
  function build(ctx, dest) {
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -20; comp.knee.value = 10; comp.ratio.value = 3.5; comp.attack.value = .004; comp.release.value = .22;
    var makeup = ctx.createGain(); makeup.gain.value = 2.2;
    var lim = ctx.createDynamicsCompressor(); lim.threshold.value = -1.5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08;
    comp.connect(makeup); makeup.connect(lim); lim.connect(dest || ctx.destination);
    return comp;   // connect your master into this
  }
  window.OviLoudness = { build: build };
})();

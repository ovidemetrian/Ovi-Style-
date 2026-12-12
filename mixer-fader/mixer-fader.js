/* MIXER FADER: keeps the amber fill under the cap. Works for every input.fader on the page. */
(function(){
  function paint(f){var lo=+f.min||0,hi=+f.max||1;f.style.setProperty('--v',((f.value-lo)/(hi-lo)*100)+'%')}
  document.querySelectorAll('input.fader').forEach(function(f){paint(f);f.addEventListener('input',function(){paint(f)})});
})();

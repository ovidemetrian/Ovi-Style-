/* ASK-AN-AI CHIPS. USE:
   <ul class="rows"><li><a data-ai="claude" data-ask="Read https://... and tell me ...">Recruiter: right for the role? <small>Claude</small></a>
                        <button class="copy" data-ask="Read https://... and tell me ...">copy</button></li></ul>
   data-ai: claude · chatgpt · perplexity · gemini.  The link opens that AI in a new tab with the question typed in. */
(function () {
  var AI = { claude: "https://claude.ai/new?q=", chatgpt: "https://chatgpt.com/?q=", perplexity: "https://www.perplexity.ai/search?q=", gemini: "https://gemini.google.com/app?q=" };
  function run() {
    document.querySelectorAll("a[data-ai][data-ask]").forEach(function (a) { var u = AI[a.dataset.ai]; if (!u) return; a.href = u + encodeURIComponent(a.dataset.ask); a.target = "_blank"; a.rel = "noopener"; });
    document.querySelectorAll("button.copy[data-ask]").forEach(function (b) { b.addEventListener("click", function () { var t = b.dataset.ask;
      function ok() { b.textContent = "copied"; setTimeout(function () { b.textContent = "copy"; }, 1500); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () { prompt("Copy this:", t); }); else prompt("Copy this:", t); }); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

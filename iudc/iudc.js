/* IUDC PARTS: the behaviour for IUDC SEAL and HUMAN KEYS (HEALTH LIGHTS are CSS only).
   IUDC.seal(el, state, text?)  set a seal: "ok" | "sent" | "sim" | "diff" | "none" | "bad"; text replaces the default words
   IUDC.health(li, state)       set a lamp: "ok" | "warn" | "bad" | "off"
   HUMAN KEYS: tap to engage, hold 1.2 s to release. Each change fires on the key:
   key.addEventListener("human-key", e => e.detail = { key: "hush", on: true })
   There is deliberately no function to press a human key from code: only a person can. */
(function () {
  "use strict";
  var WORDS = { ok: "✓ confirmed", sent: "sent · not verified", sim: "simulated", diff: "differs", none: "no connector", bad: "✗ refused" };
  function seal(el, state, text) { el.dataset.state = state; el.dataset.label = text || WORDS[state] || state; }
  function health(li, state) { li.dataset.state = state; }
  var HOLD = 1200;
  function key(b) {
    var bar = b.querySelector(".hold"), sub = b.querySelector("small"), idle = sub ? sub.textContent : "", t0 = 0, raf = 0;
    function set(on) { b.classList.toggle("engaged", on); b.setAttribute("aria-pressed", String(on)); if (sub) sub.textContent = on ? "Engaged · hold to release" : idle;
      b.dispatchEvent(new CustomEvent("human-key", { bubbles: true, detail: { key: b.dataset.key, on: on } })); }
    function stop() { cancelAnimationFrame(raf); raf = 0; if (bar) bar.style.width = "0"; }
    function tick(now) { var p = Math.min(1, (now - t0) / HOLD); if (bar) bar.style.width = p * 100 + "%"; if (p >= 1) { stop(); set(false); return; } raf = requestAnimationFrame(tick); }
    b.addEventListener("pointerdown", function (e) { if (!e.isTrusted) return; if (!b.classList.contains("engaged")) { set(true); return; } t0 = performance.now(); raf = requestAnimationFrame(tick); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, stop); });
    b.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); if (!b.classList.contains("engaged")) set(true); else { t0 = performance.now(); raf = requestAnimationFrame(tick); } } });
    b.addEventListener("keyup", stop); b.setAttribute("aria-pressed", "false");
  }
  function boot() { document.querySelectorAll(".iudc-seal").forEach(function (s) { seal(s, s.dataset.state || "none", s.dataset.label); }); document.querySelectorAll(".human-key").forEach(key); }
  window.IUDC = { seal: seal, health: health };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

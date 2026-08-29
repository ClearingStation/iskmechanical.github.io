// Minimal JS: mobile nav toggle + conversion event tracking. No frameworks.
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Conversion tracking: every element with data-track fires a GA4 event.
  // Phone links additionally fire a "phone_call" event — the key metric.
  function track(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-track], a[href^='tel:'], a[href^='sms:']");
    if (!el) return;
    var label = el.getAttribute("data-track") || "link";
    var href = el.getAttribute("href") || "";
    track("cta_click", { cta: label, page: location.pathname });
    if (href.indexOf("tel:") === 0) track("phone_call", { cta: label, page: location.pathname });
    if (href.indexOf("sms:") === 0) track("text_click", { cta: label, page: location.pathname });
  });

  // Scroll-reveal on cards and rows (skipped for reduced-motion users).
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".why-grid > div, .link-rows li, .steps li").forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 80 + "ms";
      io.observe(el);
    });
  }

  // Scroll depth (25/50/75/100) for conversion analysis.
  var marks = [25, 50, 75, 100];
  var fired = {};
  window.addEventListener("scroll", function () {
    var h = document.documentElement;
    var pct = Math.round(((h.scrollTop + h.clientHeight) / h.scrollHeight) * 100);
    marks.forEach(function (m) {
      if (pct >= m && !fired[m]) {
        fired[m] = true;
        track("scroll_depth", { percent: m, page: location.pathname });
      }
    });
  }, { passive: true });
})();

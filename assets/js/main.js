/* Finora — interactivity. No external dependencies. */
(function () {
  "use strict";

  var docEl = document.documentElement;
  docEl.classList.remove("no-js");
  docEl.classList.add("js");

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DICT = window.FINORA_I18N || { uk: {}, en: {} };
  var SUPPORTED = ["uk", "en"];

  /* ---------- i18n ---------- */
  function getInitialLang() {
    var saved = null;
    try { saved = localStorage.getItem("finora-lang"); } catch (e) {}
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "uk").toLowerCase();
    return nav.indexOf("uk") === 0 ? "uk" : (nav.indexOf("en") === 0 ? "en" : "uk");
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "uk";
    var table = DICT[lang] || {};

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = table[el.getAttribute("data-i18n")];
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var val = table[el.getAttribute("data-i18n-ph")];
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    docEl.setAttribute("lang", lang);
    try { localStorage.setItem("finora-lang", lang); } catch (e) {}

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      // Active pill is an emerald chip that reads on both the dark hero and the solid header.
      btn.classList.toggle("bg-emerald-500", active);
      btn.classList.toggle("text-navy-950", active);
    });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });
  applyLang(getInitialLang());

  /* ---------- Header shadow on scroll ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("header-solid", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("hidden") === false;
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileMenu.classList.add("hidden");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("reveal-in"); });
  } else {
    var obs = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          // subtle stagger among siblings within the same container
          var siblings = el.parentElement ? el.parentElement.querySelectorAll(":scope > .reveal") : [el];
          var idx = Array.prototype.indexOf.call(siblings, el);
          el.style.transitionDelay = Math.min(idx * 70, 280) + "ms";
          el.classList.add("reveal-in");
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Animated stat counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-value")) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (prefersReduced) { el.textContent = prefix + target + suffix; return; }
    var start = performance.now();
    var dur = 1400;
    function frame(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCount);
    } else {
      var cObs = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateCount(entry.target); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cObs.observe(el); });
    }
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Lead form validation (client-side demo) ---------- */
  var form = document.getElementById("lead-form");
  if (form) {
    var success = document.getElementById("form-success");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, show) {
      var msg = form.querySelector('[data-err="' + field + '"]');
      var input = form.querySelector('[name="' + field + '"]');
      if (msg) msg.classList.toggle("hidden", !show);
      if (input) input.setAttribute("aria-invalid", show ? "true" : "false");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var okName = name && name.value.trim().length > 0;
      var okEmail = email && emailRe.test(email.value.trim());

      setError("name", !okName);
      setError("email", !okEmail);

      if (!okName) { name.focus(); return; }
      if (!okEmail) { email.focus(); return; }

      // Demo only: no backend. Show confirmation.
      if (success) {
        success.classList.remove("hidden");
        success.classList.add("flex");
      }
      form.querySelectorAll("input, textarea, button").forEach(function (c) { c.setAttribute("disabled", "true"); });
    });

    // clear an error as the user corrects the field
    ["name", "email"].forEach(function (f) {
      var input = form.querySelector('[name="' + f + '"]');
      if (input) input.addEventListener("input", function () { setError(f, false); });
    });
  }
})();

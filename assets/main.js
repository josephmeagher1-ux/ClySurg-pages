/* =========================================================================
   Clybaun Surgery — main.js
   Vanilla JS, no dependencies. Progressively enhances static HTML.
   ========================================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------------------
     Theme toggle (light / dark) — persisted in localStorage
     --------------------------------------------------------------------- */
  const THEME_KEY = "clybaun.theme";
  const root = document.documentElement;
  root.classList.add("js");
  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  }
  function setStoredTheme(value) {
    try {
      localStorage.setItem(THEME_KEY, value);
    } catch {
      /* storage unavailable — keep in-memory theme only */
    }
  }
  const stored = getStoredTheme();
  if (stored === "light" || stored === "dark") {
    root.setAttribute("data-theme", stored);
  }

  const themeToggle = document.querySelector("[data-theme-toggle]");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme")
        || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      setStoredTheme(next);
      themeToggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  /* ---------------------------------------------------------------------
     Mobile drawer
     --------------------------------------------------------------------- */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const drawer    = document.querySelector("[data-drawer]");
  const scrim     = document.querySelector("[data-scrim]");
  const drawerClose = document.querySelector("[data-drawer-close]");

  function setDrawer(open) {
    if (!drawer || !scrim || !navToggle) return;
    drawer.dataset.open = open ? "true" : "false";
    scrim.dataset.open  = open ? "true" : "false";
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const firstLink = drawer.querySelector(".mobile-drawer__list a, .mobile-drawer__cta .btn, [data-drawer-close]");
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
  }
  if (navToggle) navToggle.addEventListener("click", () => setDrawer(drawer.dataset.open !== "true"));
  if (scrim)     scrim.addEventListener("click",     () => setDrawer(false));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && drawer.dataset.open === "true") setDrawer(false);
  });

  /* ---------------------------------------------------------------------
     Open-now indicator
     Hours: Mon–Fri 08:30–18:00, Sat 09:00–13:00, Sun closed
     --------------------------------------------------------------------- */
  const HOURS = [
    null,                          // Sun
    { open: 8 * 60 + 30, close: 18 * 60 },  // Mon
    { open: 8 * 60 + 30, close: 18 * 60 },  // Tue
    { open: 8 * 60 + 30, close: 18 * 60 },  // Wed
    { open: 8 * 60 + 30, close: 18 * 60 },  // Thu
    { open: 8 * 60 + 30, close: 18 * 60 },  // Fri
    { open: 9 * 60,      close: 13 * 60 },  // Sat
  ];
  function fmt(min) {
    const h = Math.floor(min / 60), m = min % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  }
  function status() {
    const now = new Date();
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    const today = HOURS[day];
    if (today && mins >= today.open && mins < today.close) {
      return { open: true, label: `Open now · until ${fmt(today.close)}` };
    }
    if (today && mins < today.open) {
      return { open: false, label: `Closed · opens at ${fmt(today.open)}` };
    }
    let next = day, daysAhead = 0;
    for (let i = 1; i <= 7; i++) {
      const d = (day + i) % 7;
      if (HOURS[d]) { next = d; daysAhead = i; break; }
    }
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const when = daysAhead === 1 ? "tomorrow" : dayNames[next];
    return { open: false, label: `Closed · opens ${when} at ${fmt(HOURS[next].open)}` };
  }
  document.querySelectorAll("[data-status-badge]").forEach(el => {
    const s = status();
    el.dataset.status = s.open ? "open" : "closed";
    const text = el.querySelector("[data-status-label]");
    if (text) text.textContent = s.label;
  });

  /* ---------------------------------------------------------------------
     Highlight today's row in hours list
     --------------------------------------------------------------------- */
  const todayIndex = new Date().getDay();
  document.querySelectorAll(".hours-list li").forEach(li => {
    const idx = parseInt(li.dataset.day, 10);
    if (idx === todayIndex) li.dataset.today = "true";
  });

  /* ---------------------------------------------------------------------
     Highlight active nav link
     --------------------------------------------------------------------- */
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("nav a[href]").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path || (path === "" && href === "index.html")) {
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---------------------------------------------------------------------
     Copy-to-clipboard
     --------------------------------------------------------------------- */
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(value);
        btn.dataset.copied = "true";
        const original = btn.querySelector("[data-copy-label]");
        if (original) {
          const orig = original.textContent;
          original.textContent = "Copied";
          setTimeout(() => {
            original.textContent = orig;
            btn.dataset.copied = "false";
          }, 1600);
        }
      } catch {
        /* clipboard not available — silent fallback */
      }
    });
  });

  /* ---------------------------------------------------------------------
     Reveal-on-scroll
     --------------------------------------------------------------------- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-revealed"));
  }

  /* ---------------------------------------------------------------------
     mailto: fallback for forms with data-mailto
     --------------------------------------------------------------------- */
  document.querySelectorAll("form[data-mailto]").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const fd = new FormData(form);
      const subject = form.dataset.subject || `Enquiry via website`;
      const lines = [];
      for (const [key, val] of fd.entries()) {
        if (val) lines.push(`${key}: ${val}`);
      }
      const body = encodeURIComponent(lines.join("\n"));
      window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${body}`;
    });
  });

  /* ---------------------------------------------------------------------
     Year stamp
     --------------------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

})();

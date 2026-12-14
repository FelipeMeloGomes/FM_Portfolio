  // Theme system
  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  const themeBtn = document.getElementById("themeBtn");
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");

  // Accessible labels in the page's language (PT-BR / EN)
  const t = document.documentElement.lang.toLowerCase().startsWith("pt")
    ? { themeLight: "Ativar tema claro", themeDark: "Ativar tema escuro", menuOpen: "Abrir menu", menuClose: "Fechar menu" }
    : { themeLight: "Enable light theme", themeDark: "Enable dark theme", menuOpen: "Open menu", menuClose: "Close menu" };

  function getStoredTheme() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem("theme", theme); } catch (e) {}
    }
    const isDark = theme === "dark";
    themeBtn?.setAttribute("aria-label", isDark ? t.themeLight : t.themeDark);
  }
  function toggleTheme() {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  }
  themeBtn?.addEventListener("click", toggleTheme);

  const storedTheme = getStoredTheme();
  setTheme(
    storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : themeMedia.matches ? "dark" : "light"
  );
  themeMedia.addEventListener("change", (event) => {
    const saved = getStoredTheme();
    if (saved !== "light" && saved !== "dark") {
      setTheme(event.matches ? "dark" : "light");
    }
  });

  // Mobile menu
  function setMenu(open) {
    mobileNav.setAttribute("data-open", String(open));
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? t.menuClose : t.menuOpen);
  }
  menuBtn?.addEventListener("click", () => setMenu(mobileNav.getAttribute("data-open") !== "true"));
  mobileNav?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => setMenu(false))
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  // Scroll header
  function onScroll() {
    header?.classList.toggle("is-scrolled", (window.scrollY || 0) > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Certificate preview
  const certImages = [...document.querySelectorAll(".cert-plate__imgs img")];
  const certRows = [...document.querySelectorAll(".cert-row")];
  const certCaption = document.getElementById("certCaption");

  function showCert(row) {
    const index = Number(row.dataset.index);
    certImages.forEach((img, i) => img.classList.toggle("is-active", i === index));
    if (certCaption) certCaption.textContent = `${row.dataset.title}, ${row.dataset.year}`;
  }
  certRows.forEach((row) => {
    row.addEventListener("mouseenter", () => showCert(row));
    row.addEventListener("focus", () => showCert(row));
  });



  // Section reveals
  const revealTargets = [];
  const revealGroups = new Map();
  let revealObserver = null;

  function addReveal(el, delay) {
    if (!el) return;
    el.classList.add("will-reveal");
    el.style.setProperty("--rv-delay", `${delay}ms`);
    revealTargets.push(el);
  }

  function addRevealGroup(trigger, targets) {
    if (!trigger || !targets.length) return;
    revealGroups.set(trigger, targets);
    revealTargets.push(trigger);
    // Also observe children directly as a fallback.
    targets.forEach((el) => { if (!revealTargets.includes(el)) revealTargets.push(el); });
  }

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canReveal = "IntersectionObserver" in window && !prefersReduced;

  if (canReveal) {
    try {
      const reveal = (el) => {
        if (!el || el.classList.contains("is-in")) return;
        el.classList.add("is-in");
        revealGroups.get(el)?.forEach((child) => child.classList.add("is-in"));
        revealObserver?.unobserve(el);
      };

      document.querySelectorAll(".section__title, .contact__title").forEach((el) => addReveal(el, 0));
      document.querySelectorAll(".section__lead, .contact__note").forEach((el) => addReveal(el, 120));

      document.querySelectorAll(".work__row").forEach((row, i) => {
        addReveal(row.querySelector(".work__main"), 60 + i * 100);
        addReveal(row.querySelector(".work__media"), 160 + i * 100);
      });

      addReveal(document.querySelector(".about__statement"), 60);
      document.querySelectorAll(".about__copy > p").forEach((el, i) => addReveal(el, 120 + i * 80));
      document.querySelectorAll(".about__fact").forEach((el, i) => addReveal(el, 140 + i * 70));
      document.querySelectorAll(".stack__col").forEach((el, i) => addReveal(el, 160 + i * 90));

      document.querySelectorAll(".career__item").forEach((el, i) => addReveal(el, 60 + i * 90));

      addReveal(document.querySelector(".cert-plate"), 40);
      addReveal(document.querySelector(".cert-caption"), 140);
      document.querySelectorAll(".cert-list li").forEach((el, i) =>
        addReveal(el, 80 + Math.min(i, 5) * 45)
      );

      const bookTargets = [];
      document.querySelectorAll(".book").forEach((book, i) => {
        const base = 60 + i * 80;
        [
          [book.querySelector(".book__cover"), base],
          [book.querySelector(".book__title"), base + 120],
          [book.querySelector(".book__author"), base + 160],
          [book.querySelector(".book__status"), base + 190],
        ].forEach(([el, delay]) => {
          if (!el) return;
          el.classList.add("will-reveal");
          el.style.setProperty("--rv-delay", `${delay}ms`);
          bookTargets.push(el);
        });
      });
      addRevealGroup(document.querySelector(".books"), bookTargets);

      addReveal(document.querySelector(".contact__title"), 40);
      addReveal(document.querySelector(".contact__note"), 140);
      addReveal(document.querySelector(".contact__bottom"), 240);

      const revealVisible = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        revealTargets.forEach((el) => {
          if (el.classList.contains("is-in")) return;
          const r = el.getBoundingClientRect();
          if (r.top < vh * 0.96 && r.bottom > 0) reveal(el);
        });
      };

      let revealTicking = false;
      const scheduleReveal = () => {
        if (revealTicking) return;
        revealTicking = true;
        requestAnimationFrame(() => {
          revealVisible();
          revealTicking = false;
        });
      };

      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) reveal(entry.target);
          });
        },
        { rootMargin: "0px 0px -5% 0px", threshold: 0.01 }
      );

      root.classList.add("reveal-ready");
      revealTargets.forEach((el) => revealObserver.observe(el));
      window.addEventListener("load", () => requestAnimationFrame(revealVisible), { once: true });
      requestAnimationFrame(() => requestAnimationFrame(revealVisible));
      window.addEventListener("scroll", scheduleReveal, { passive: true, capture: true });
      window.addEventListener("resize", scheduleReveal);
      document.addEventListener("scroll", scheduleReveal, { passive: true, capture: true });
      window.addEventListener("pageshow", revealVisible);
      window.setTimeout(revealVisible, 300);
      window.setTimeout(revealVisible, 1200);
      // Final safety net: never leave content hidden.
      window.setTimeout(() => {
        document.querySelectorAll(".will-reveal:not(.is-in)").forEach((el) => el.classList.add("is-in"));
      }, 6000);
    } catch (error) {
      document.querySelectorAll(".will-reveal:not(.is-in)").forEach((el) => el.classList.add("is-in"));
    }
  }

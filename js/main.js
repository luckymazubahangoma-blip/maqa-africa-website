(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;
  let tickerCallback = null;

  const fallbackNavbar = `
    <header class="site-header">
      <div class="container nav-wrap">
        <a class="brand" href="index.html" aria-label="MAQA Africa home"><img src="images/logo.png" alt="MAQA Africa"></a>
        <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-navigation"><span></span><span></span></button>
        <nav class="primary-nav" id="primary-navigation" aria-label="Primary navigation">
          <a href="index.html">Home</a><a href="about.html">About</a>
          <a href="for-mines-and-contractors.html">For mines</a><a href="for-suppliers.html">For suppliers</a>
          <a href="how-it-works.html">How it works</a><a class="nav-cta" href="contact.html">Get in touch</a>
        </nav>
      </div>
    </header>`;

  const fallbackFooter = `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-brand"><a href="index.html"><img src="images/logo.png" alt="MAQA Africa"></a><p>Supplier intelligence for stronger local supply chains.</p><span class="footer-tagline">FIND. PREPARE. CONNECT.</span></div>
        <div class="footer-links">
          <div><p class="footer-label">Explore</p><a href="about.html">About MAQA Africa</a><a href="how-it-works.html">How it works</a><a href="for-mines-and-contractors.html">For mines &amp; contractors</a><a href="for-suppliers.html">For suppliers</a></div>
          <div><p class="footer-label">Get in touch</p><a href="contact.html">Contact &amp; registration</a><a href="privacy.html">Privacy information</a></div>
        </div>
      </div>
      <div class="container footer-bottom"><span>© <span data-year></span> MAQA Africa. All rights reserved.</span><span>Independent supplier intelligence. Not a tender platform or government certification body.</span></div>
    </footer>`;

  async function loadComponents() {
    const slots = [...document.querySelectorAll("[data-include]")];
    await Promise.all(slots.map(async slot => {
      const path = slot.getAttribute("data-include");
      try {
        const response = await fetch(path, { credentials: "same-origin" });
        if (!response.ok) throw new Error("Could not load " + path + ": " + response.status);
        const markup = await response.text();
        if (!markup.trim()) throw new Error("Empty component response: " + path);
        slot.innerHTML = markup;
      } catch (error) {
        console.error("MAQA component loading:", error);
        slot.innerHTML = path.includes("navbar") ? fallbackNavbar : fallbackFooter;
        slot.setAttribute("data-fallback", "true");
      }
    }));
    setupNavigation();
    setCurrentPage();
    renderIcons();
  }

  function setupNavigation() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".primary-nav");
    if (!header || !toggle || !nav || toggle.dataset.ready === "true") return;
    toggle.dataset.ready = "true";

    const close = (restoreFocus = false) => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      if (open && window.matchMedia("(max-width: 720px)").matches) {
        const firstLink = nav.querySelector("a");
        if (firstLink) requestAnimationFrame(() => firstLink.focus());
      }
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => close()));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") close(true);
    });
    document.addEventListener("click", event => {
      if (toggle.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) close();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) close();
    });
  }

  function setCurrentPage() {
    const currentPath = window.location.pathname.replace(/\/$/, "/index.html");
    document.querySelectorAll(".primary-nav a").forEach(link => {
      link.removeAttribute("aria-current");
      try {
        const linkPath = new URL(link.getAttribute("href"), window.location.href).pathname;
        if (linkPath === currentPath) link.setAttribute("aria-current", "page");
      } catch (_) {}
    });
  }

  function renderIcons() {
    try {
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
    } catch (error) {
      console.warn("Lucide icons could not be rendered:", error);
    }
  }

  function setupSmoothScroll() {
    if (reducedMotion || !window.Lenis || !window.gsap || !window.ScrollTrigger) return;
    try {
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.1,
        wheelMultiplier: 0.9
      });
      lenis.on("scroll", ScrollTrigger.update);
      tickerCallback = time => lenis && lenis.raf(time * 1000);
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
          const id = link.getAttribute("href").slice(1);
          if (!id) return;
          const target = document.getElementById(decodeURIComponent(id));
          if (!target || !lenis) return;
          event.preventDefault();
          lenis.scrollTo(target, { offset: -24 });
        });
      });
    } catch (error) {
      console.warn("Smooth scrolling unavailable; native scrolling remains active:", error);
      if (lenis) lenis.destroy();
      lenis = null;
    }
  }

  function setupMotion() {
    if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;
    try {
      gsap.registerPlugin(ScrollTrigger);

      if (document.querySelector(".home-hero")) {
        gsap.from(".home-hero .eyebrow, .home-hero .hero-method", {
          y: 14, duration: 0.65, stagger: 0.08, ease: "power3.out", delay: 0.08
        });
        gsap.from(".home-hero h1", {
          y: 24, duration: 0.8, ease: "power3.out", delay: 0.16
        });
        gsap.from(".home-hero .hero-copy, .home-hero .hero-actions, .home-hero .hero-proof", {
          y: 14, duration: 0.7, stagger: 0.1, ease: "power2.out", delay: 0.22
        });
        gsap.to(".hero-orbit-one", {
          rotation: 18, y: 28, ease: "none",
          scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: 1 }
        });
      }

      gsap.utils.toArray("[data-reveal]").forEach((item, index) => {
        gsap.from(item, {
          y: 16, duration: 0.6, ease: "power2.out",
          delay: (index % 3) * 0.035,
          scrollTrigger: { trigger: item, start: "top 92%", once: true }
        });
      });
      ScrollTrigger.refresh();
      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    } catch (error) {
      console.warn("Scroll animations unavailable; page content remains visible:", error);
    }
  }

  function setupFaqAccordions() {
    const groups = [...document.querySelectorAll(".faq-list, .contact-faq-list")];

    groups.forEach(group => {
      const items = [...group.querySelectorAll("details")];

      function getAnswer(details) {
        return details.querySelector(":scope > p");
      }

      function setExpanded(details, expanded) {
        const summary = details.querySelector(":scope > summary");
        if (summary) summary.setAttribute("aria-expanded", String(expanded));
      }

      function closeItem(details) {
        if (!details.open) return;
        const answer = getAnswer(details);
        if (!answer || reducedMotion) {
          details.open = false;
          setExpanded(details, false);
          return;
        }

        answer.style.setProperty("--faq-answer-height", answer.scrollHeight + "px");
        details.classList.add("is-closing");
        void answer.offsetHeight;
        const finish = event => {
          if (event && event.propertyName !== "max-height") return;
          answer.removeEventListener("transitionend", finish);
          details._faqFinish = null;
          details.open = false;
          details.classList.remove("is-closing");
          answer.style.setProperty("--faq-answer-height", "0px");
          setExpanded(details, false);
        };
        details._faqFinish = finish;
        answer.addEventListener("transitionend", finish);
        requestAnimationFrame(() => answer.style.setProperty("--faq-answer-height", "0px"));
      }

      function openItem(details) {
        const answer = getAnswer(details);
        if (!answer) {
          details.open = true;
          setExpanded(details, true);
          return;
        }
        details.open = true;
        details.classList.remove("is-closing");
        if (details._faqFinish) {
          answer.removeEventListener("transitionend", details._faqFinish);
          details._faqFinish = null;
        }
        setExpanded(details, true);
        answer.style.setProperty("--faq-answer-height", "0px");
        void answer.offsetHeight;
        requestAnimationFrame(() => {
          const height = answer.scrollHeight;
          answer.style.setProperty("--faq-answer-height", height + "px");
        });
      }

      items.forEach(details => {
        const summary = details.querySelector(":scope > summary");
        const answer = getAnswer(details);
        if (!summary || !answer) return;

        setExpanded(details, details.open);
        answer.style.setProperty("--faq-answer-height", details.open ? answer.scrollHeight + "px" : "0px");

        summary.addEventListener("click", event => {
          event.preventDefault();
          if (details.open && !details.classList.contains("is-closing")) {
            closeItem(details);
            return;
          }
          items.forEach(other => {
            if (other !== details && other.open) closeItem(other);
          });
          openItem(details);
        });
      });

      window.addEventListener("resize", () => {
        items.forEach(details => {
          if (!details.open || details.classList.contains("is-closing")) return;
          const answer = getAnswer(details);
          if (answer) answer.style.setProperty("--faq-answer-height", answer.scrollHeight + "px");
        });
      });
    });
  }

  function setupInteractions() {
    document.querySelectorAll("[data-year]").forEach(node => {
      node.textContent = new Date().getFullYear();
    });

    // These forms intentionally remain previews until MAQA Africa confirms a secure submission process.
    document.querySelectorAll("[data-preview-form]").forEach(form => {
      form.addEventListener("submit", event => {
        event.preventDefault();
        const feedback = form.querySelector(".form-feedback");
        if (feedback) feedback.textContent = "Preview only: your information has not been sent or stored. The secure submission service will be connected before launch.";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    try {
      await loadComponents();
    } catch (error) {
      console.error("MAQA page initialisation:", error);
    }
    setupInteractions();
    setupFaqAccordions();
    setupSmoothScroll();
    setupMotion();
    renderIcons();
  });

  window.addEventListener("pagehide", () => {
    if (lenis) lenis.destroy();
    if (tickerCallback && window.gsap) gsap.ticker.remove(tickerCallback);
  });
})();
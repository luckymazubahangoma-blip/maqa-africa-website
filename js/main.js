(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  async function loadComponents() {
    const slots = [...document.querySelectorAll("[data-include]")];
    await Promise.all(slots.map(async slot => {
      const path = slot.getAttribute("data-include");
      try {
        const response = await fetch(path);
        if (!response.ok) throw new Error("Could not load " + path + ": " + response.status);
        slot.innerHTML = await response.text();
      } catch (error) {
        console.error("MAQA component loading:", error);
        // Keep the main page usable if a shared component cannot be fetched.
        slot.hidden = true;
      }
    }));
    setupNavigation();
    setCurrentPage();
    renderIcons();
  }

  function setupNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".primary-nav");
    if (!toggle || !nav) return;
    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") close();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) close();
    });
  }

  function setCurrentPage() {
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".primary-nav a").forEach(link => {
      if (link.getAttribute("href") === current) link.setAttribute("aria-current", "page");
    });
  }

  function renderIcons() {
    try {
      if (window.lucide) window.lucide.createIcons();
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
        touchMultiplier: 1.15,
        wheelMultiplier: 0.9
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
          const href = link.getAttribute("href");
          if (!href || href === "#") return;
          const target = document.querySelector(href);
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
    // Content is visible by default. GSAP only adds a small positional movement;
    // no animation is allowed to control opacity or visibility.
    if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;
    try {
      gsap.registerPlugin(ScrollTrigger);

      gsap.from(".home-hero .eyebrow, .home-hero .hero-method", {
        y: 14, duration: 0.65, stagger: 0.08, ease: "power3.out", delay: 0.08
      });
      gsap.from(".home-hero h1", {
        y: 24, duration: 0.8, ease: "power3.out", delay: 0.16
      });
      gsap.from(".home-hero .hero-copy, .home-hero .hero-actions, .home-hero .hero-proof", {
        y: 14, duration: 0.7, stagger: 0.1, ease: "power2.out", delay: 0.22
      });

      gsap.utils.toArray("[data-reveal]").forEach((item, index) => {
        gsap.from(item, {
          y: 16,
          duration: 0.6,
          ease: "power2.out",
          delay: (index % 3) * 0.04,
          scrollTrigger: { trigger: item, start: "top 90%", once: true }
        });
      });

      const faqIntro = document.querySelector(".faq-section .faq-intro");
      const faqQuestions = gsap.utils.toArray(".faq-section .faq-list details");
      if (faqIntro) {
        gsap.from(faqIntro.children, {
          y: 14, duration: 0.55, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: faqIntro, start: "top 88%", once: true }
        });
      }
      if (faqQuestions.length) {
        gsap.from(faqQuestions, {
          x: 14, duration: 0.55, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: ".faq-list", start: "top 88%", once: true }
        });
      }

      gsap.to(".hero-orbit-one", {
        rotation: 18, y: 28, ease: "none",
        scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      ScrollTrigger.refresh();
    } catch (error) {
      console.warn("Scroll animations unavailable; all page content remains visible:", error);
    }
  }

  function setupInteractions() {
    document.querySelectorAll("[data-year]").forEach(node => {
      node.textContent = new Date().getFullYear();
    });
    document.querySelectorAll("[data-preview-form]").forEach(form => {
      form.addEventListener("submit", event => {
        event.preventDefault();
        const feedback = form.querySelector(".form-feedback");
        if (feedback) feedback.textContent = "Preview only: your information has not been sent or stored. The secure submission service will be connected before launch.";
      });
    });
    // FAQ disclosure uses native <details>/<summary>; CSS provides the visual transition.
  }

  document.addEventListener("DOMContentLoaded", async () => {
    try {
      await loadComponents();
    } catch (error) {
      console.error("MAQA page initialisation:", error);
    }
    setupInteractions();
    setupSmoothScroll();
    setupMotion();
    renderIcons();
  });
})();
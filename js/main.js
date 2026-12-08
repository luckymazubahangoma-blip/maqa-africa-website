(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  async function loadComponents() {
    const slots = [...document.querySelectorAll("[data-include]")];
    await Promise.all(slots.map(async slot => {
      const path = slot.getAttribute("data-include");
      try {
        const response = await fetch(path);
        if (!response.ok) throw new Error("Could not load " + path);
        slot.innerHTML = await response.text();
      } catch (error) {
        console.error(error);
        slot.innerHTML = "";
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
    document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 720) close(); });
  }

  function setCurrentPage() {
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".primary-nav a").forEach(link => {
      if (link.getAttribute("href") === current) link.setAttribute("aria-current", "page");
    });
  }

  function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  function setupSmoothScroll() {
    if (reducedMotion || !window.Lenis || !window.gsap || !window.ScrollTrigger) return;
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
        const target = document.querySelector(link.getAttribute("href"));
        if (!target || !lenis) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: -24 });
      });
    });
  }

  function setupMotion() {
    const revealItems = [...document.querySelectorAll("[data-reveal]")].filter(item => !item.closest(".faq-section"));
    if (!window.gsap || !window.ScrollTrigger || reducedMotion) {
      revealItems.forEach(item => item.classList.add("is-revealed"));
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".home-hero .eyebrow, .home-hero .hero-method", { y: 18, autoAlpha: 0, duration: .7, stagger: .1, ease: "power3.out", delay: .12 });
    gsap.from(".home-hero h1", { y: 42, autoAlpha: 0, duration: 1, ease: "power3.out", delay: .32 });
    gsap.from(".home-hero .hero-copy, .home-hero .hero-actions, .home-hero .hero-proof", {
      y: 22, autoAlpha: 0, duration: .8, stagger: .13, ease: "power2.out", delay: .45
    });

    const faqIntro = document.querySelector(".faq-section .faq-intro");
    const faqQuestions = gsap.utils.toArray(".faq-section .faq-list details");
    if (faqIntro && faqQuestions.length) {
      const faqTimeline = gsap.timeline({
        scrollTrigger: { trigger: ".faq-section", start: "top 72%", once: true }
      });
      faqTimeline
        .fromTo(faqIntro.querySelectorAll(".eyebrow, h2, > p, .text-link"),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: .65, stagger: .12, ease: "power3.out" }
        )
        .fromTo(faqQuestions,
          { x: 34, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: .7, stagger: .11, ease: "power3.out" },
          "-=.35"
        );
    }
    revealItems.forEach((item, index) => {
      gsap.fromTo(item,
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: .75, ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 88%", once: true },
          delay: Math.min((index % 3) * .06, .12)
        }
      );
    });
    gsap.fromTo(".quota-bar", { scaleY: 0 }, {
      scaleY: 1, duration: 1.1, stagger: .12, ease: "power3.out",
      scrollTrigger: { trigger: ".quota-chart", start: "top 78%", once: true }
    });
    gsap.from(".spend-stat", {
      y: 20, autoAlpha: 0, duration: .85, stagger: .16, ease: "power2.out",
      scrollTrigger: { trigger: ".spend-graphic", start: "top 78%", once: true }
    });
    gsap.to(".kitwe-bar-track span", {
      scaleX: 1, duration: 1.15, stagger: .16, ease: "power3.out",
      scrollTrigger: { trigger: ".kitwe-bars", start: "top 80%", once: true }
    });
    gsap.to(".hero-orbit-one", {
      rotation: 24, y: 45, ease: "none",
      scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: 1 }
    });
    ScrollTrigger.refresh();
  }

  function setupInteractions() {
    document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());
    document.querySelectorAll("[data-preview-form]").forEach(form => {
      form.addEventListener("submit", event => {
        event.preventDefault();
        const feedback = form.querySelector(".form-feedback");
        if (feedback) feedback.textContent = "Preview only: your information has not been sent or stored. The secure submission service will be connected before launch.";
      });
    });
    const faqItems = document.querySelectorAll(".faq-list details");
    faqItems.forEach(detail => {
      const summary = detail.querySelector("summary");
      const answer = summary?.nextElementSibling;
      if (!summary || !answer) return;

      let answerAnimation;
      summary.addEventListener("click", event => {
        event.preventDefault();
        const isOpen = detail.open;

        // Stop an in-progress animation cleanly before reversing direction.
        if (answerAnimation) {
          answerAnimation.cancel();
          answerAnimation = null;
        }

        if (isOpen) {
          const currentHeight = answer.getBoundingClientRect().height;
          answer.style.overflow = "hidden";
          answerAnimation = answer.animate(
            [
              { height: currentHeight + "px", opacity: 1, transform: "translateY(0)" },
              { height: "0px", opacity: 0, transform: "translateY(-6px)" }
            ],
            { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" }
          );
          answerAnimation.onfinish = () => {
            detail.open = false;
            answer.style.removeProperty("height");
            answer.style.removeProperty("overflow");
            answer.style.removeProperty("opacity");
            answer.style.removeProperty("transform");
            answerAnimation = null;
          };
        } else {
          // Close any other open answer first; each answer animates independently.
          faqItems.forEach(other => {
            if (other !== detail && other.open) {
              const otherAnswer = other.querySelector("summary + p");
              other.open = false;
              if (otherAnswer) {
                otherAnswer.style.removeProperty("height");
                otherAnswer.style.removeProperty("overflow");
                otherAnswer.style.removeProperty("opacity");
                otherAnswer.style.removeProperty("transform");
              }
            }
          });
          detail.open = true;
          answer.style.overflow = "hidden";
          answer.style.height = "0px";
          answer.style.opacity = "0";
          answer.style.transform = "translateY(-6px)";
          // Measure after opening so the browser has the real content dimensions.
          const targetHeight = answer.scrollHeight;
          answerAnimation = answer.animate(
            [
              { height: "0px", opacity: 0, transform: "translateY(-6px)" },
              { height: targetHeight + "px", opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 720, easing: "cubic-bezier(.22,1,.36,1)" }
          );
          answerAnimation.onfinish = () => {
            answer.style.removeProperty("height");
            answer.style.removeProperty("overflow");
            answer.style.removeProperty("opacity");
            answer.style.removeProperty("transform");
            answerAnimation = null;
          };
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    await loadComponents();
    setupInteractions();
    setupSmoothScroll();
    setupMotion();
    renderIcons();
  });
})();
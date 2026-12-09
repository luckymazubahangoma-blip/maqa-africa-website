(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  // ---------------------------------------------------------------------------
  // Readability, spacing and FAQ fixes. Injected here so every page gets them
  // without HTML changes. These apply to everyone, including reduced motion.
  // ---------------------------------------------------------------------------
  function injectFixStyles() {
    const css = `
/* ===== Readability: stronger light text on dark areas ===== */
.hero-shade{background:linear-gradient(90deg,#0a1317f5,#0a1317e0 50%,#0a131785),linear-gradient(0deg,#0a131770,transparent 55%)!important}
@media(max-width:720px){.hero-shade{background:linear-gradient(90deg,#0a1317f0,#0a1317cc),linear-gradient(0deg,#0a131770,transparent)!important}}
.home-hero .hero-copy{color:#ffffffe6}
.home-hero .hero-capabilities{color:#fffffff0!important;font-size:10px!important;text-shadow:0 1px 10px #0a1317}
.hero-proof,.hero-side-note,.hero-footnote{color:#ffffffe0!important;text-shadow:0 1px 10px #0a1317}
.home-hero .hero-method span{color:#ffffffb8}
.page-hero-inner>p:not(.eyebrow),.contact-hero-inner>p:not(.eyebrow){color:#ffffffe8!important}
.about-hero-meta,.buyer-hero-note,.supplier-hero-foot{color:#ffffffd6!important;text-shadow:0 1px 10px #0a1317}
.section-heading-light>p,.buyer-services .section-heading>p,.buyer-locas .section-heading>p,.supplier-steps .section-heading>p{color:#ffffffd0!important}
.regulation-fact p{color:#ffffffcc}
.chart-unit,.table-heading>span{color:#ffffffc8}
.quota-axis{color:#ffffffbb}
.quota-period{color:#ffffffd0}
.requirements-table td{color:#ffffffd4}
.regulation-section .chart-source{color:#ffffffbc!important}
.buyer-target>p:not(.eyebrow){color:#ffffffd6}
.buyer-target-steps span{color:#ffffffd6}
.buyer-source{color:#ffffffb8}
.buyer-service-list p{color:#ffffffcc}
.buyer-service-list small{color:#ffffffb8}
.buyer-locas-grid p{color:#ffffffd0}
.buyer-locas-note{color:#ffffffc0}
.about-research-heading>p:last-child{color:#ffffffc8}
.about-research-stats span{color:#ffffffd6}
.about-research-note{color:#ffffffb8}
.about-values p{color:#ffffffcc}
.supplier-step-track p{color:#ffffffcc}
.home-final-cta .final-cta-inner>p:not(.eyebrow){color:#ffffffd2}
.footer-brand p{color:#ffffffc4}
.footer-links a{color:#ffffffd6}
.footer-bottom{color:#ffffffaa}

/* ===== Readability: text that was too pale on light backgrounds ===== */
.kitwe-research-section .chart-source,.evidence-section .chart-source,.spend-graphic .chart-source{color:#56626a!important}
.chart-source a{color:inherit;text-decoration:underline;text-underline-offset:2px}
.supplier-stat-source,.buyer-last-reviewed,.buyer-category-note{color:#56626a!important}
.form-required-note,.form-honesty-note,.form-section-label small{color:#5f6b70}
.contact-consent p{color:#58656a}
.contact-form input::placeholder,.contact-form textarea::placeholder{color:#7a8487}
.spend-stat-label,.spend-stat>p{color:#56626a}
.eyebrow:not(.eyebrow-light){color:#98582f}
.text-link:not(.text-link-light){color:#98582f}

/* ===== Spacing: tighter, more even rhythm ===== */
.section-pad{padding-top:clamp(52px,6vw,72px);padding-bottom:clamp(52px,6vw,72px)}
.home-intro{padding-bottom:36px}
.section-heading{margin-bottom:34px}
.page-hero,.about-hero,.buyer-hero,.supplier-hero{min-height:0!important;padding:150px 0 68px!important}
.contact-hero{padding:150px 0 68px}
.home-hero .hero-content{padding-bottom:84px}
.hero-proof{margin-top:44px}
.about-hero-meta,.buyer-hero-note,.supplier-hero-foot{margin-top:30px}
.home-audience-line{margin-top:44px}
.regulation-facts{margin:36px 0 48px}
.regulation-table-wrap{padding-top:32px}
.regulation-chart-wrap{padding:26px 0 30px}
.evidence-layout{margin-top:34px}
.kitwe-research{margin-top:0}
.service-steps{margin:34px 0 28px}
.assessment-note{margin-top:34px}
.home-final-cta{padding:76px 0}
.site-footer{padding:56px 0 20px}
.footer-main{padding-bottom:40px}
.contact-choice-card{min-height:0}
.supplier-step-track{margin-top:30px}
.supplier-category-focus{margin-top:30px}
.supplier-stat-strip{margin-top:30px}
.buyer-reg-grid{margin-top:32px}
.buyer-locas-grid{margin-top:28px}
.buyer-pilot-panel{padding:30px}
.about-research{margin-top:38px}
.about-founder-mark{min-height:240px}
.how-page .integrity-section:has(>.assessment-note:only-child){padding-top:0;padding-bottom:44px}
.how-page .integrity-section:has(>.assessment-note:only-child) .assessment-note{margin-top:0}
@media(max-width:720px){
  .page-hero,.about-hero,.buyer-hero,.supplier-hero{padding:124px 0 52px!important}
  .contact-hero{padding:122px 0 52px}
  .home-hero{min-height:min(640px,92svh)}
  .home-hero .hero-content{padding-top:112px;padding-bottom:56px}
  .hero-proof{margin-top:32px}
  .home-final-cta{padding:60px 0}
  .site-footer{padding:44px 0 18px}
}

/* ===== FAQ: one clean accordion. JavaScript animates the height. ===== */
html body .faq-list details[open]>p,
html body .faq-list details:not([open])>p,
body.home-page .faq-list details[open]>p,
body.home-page .faq-list details:not([open])>p{
  display:block!important;max-height:none!important;overflow:visible!important;
  opacity:1!important;transform:none!important;margin:0!important;
  padding:0 35px 22px 0!important;transition:none!important;
}
.faq-list details.is-closing[open] summary span:after,
.contact-faq-list details.is-closing[open] summary span:after{transform:rotate(90deg)!important}
`;
    const style = document.createElement("style");
    style.id = "maqa-fixes";
    style.textContent = css;
    document.head.appendChild(style);
  }
  injectFixStyles();

  // ---------------------------------------------------------------------------
  // Motion styles. Everything here is decorative: content stays visible if any
  // of it fails.
  // ---------------------------------------------------------------------------
  function injectMotionStyles() {
    if (reducedMotion) return;
    const css = `
@view-transition{navigation:auto}
@keyframes maqa-vt-out{to{opacity:0;transform:translateY(-10px)}}
@keyframes maqa-vt-in{from{opacity:0;transform:translateY(14px)}}
::view-transition-old(root){animation:maqa-vt-out .26s cubic-bezier(.4,0,1,1) both}
::view-transition-new(root){animation:maqa-vt-in .55s cubic-bezier(.16,1,.3,1) both}

.maqa-progress{position:fixed;top:0;left:0;right:0;height:2px;z-index:60;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#c78350,#e4a879);pointer-events:none}

.mw{display:inline-block;overflow:hidden;vertical-align:top;padding:.12em .06em .16em;margin:-.12em -.06em -.16em}
.mw-i{display:inline-block;will-change:transform}

.button,.text-link svg,.button svg,.contact-choice-link svg{transition:transform .35s cubic-bezier(.22,1,.36,1),background .25s,border-color .25s,color .25s}
.button:active{transform:translateY(0) scale(.97)}
.button:hover svg,.text-link:hover svg,.contact-choice-card:hover .contact-choice-link svg{transform:translate(3px,-3px)}
.text-link{transition:gap .35s cubic-bezier(.22,1,.36,1),color .25s}
.text-link:hover{gap:16px}

@media(hover:hover){
  .service-step,.integrity-list li,.about-integrity-list article,.buyer-service-list article,.buyer-reg-list article,.buyer-problem-list article,.supplier-benefit-list article,.about-values article{transition:padding-left .5s cubic-bezier(.22,1,.36,1)}
  .service-step:hover,.integrity-list li:hover,.about-integrity-list article:hover,.buyer-service-list article:hover,.buyer-reg-list article:hover,.buyer-problem-list article:hover,.supplier-benefit-list article:hover,.about-values article:hover{padding-left:12px}
  .service-step .service-number,.service-step>i{transition:color .3s,transform .5s cubic-bezier(.22,1,.36,1)}
  .service-step:hover>i{transform:translateX(-4px) scale(1.12)}
  .contact-choice-card,.about-gap-side,.regulation-fact{transition:transform .45s cubic-bezier(.22,1,.36,1)}
  .about-gap-side:hover,.regulation-fact:hover{transform:translateY(-4px)}
}

@keyframes maqa-drift{from{transform:translate3d(0,0,0) rotate(0deg)}to{transform:translate3d(-22px,16px,0) rotate(7deg)}}
.page-hero:after,.contact-hero:after,.home-final-cta:after,.home-hero .hero-orbit-two{animation:maqa-drift 18s ease-in-out infinite alternate}

@keyframes maqa-pulse{0%{box-shadow:0 0 0 0 #e4a87966}100%{box-shadow:0 0 0 14px #e4a87900}}
.pulse-dot{animation:maqa-pulse 2.4s ease-out infinite}

@keyframes maqa-nav-in{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
@media(max-width:720px){
  .primary-nav.is-open>*{animation:maqa-nav-in .5s cubic-bezier(.22,1,.36,1) both}
  .primary-nav.is-open>*:nth-child(2){animation-delay:.05s}
  .primary-nav.is-open>*:nth-child(3){animation-delay:.1s}
  .primary-nav.is-open>*:nth-child(4){animation-delay:.15s}
  .primary-nav.is-open>*:nth-child(5){animation-delay:.2s}
  .primary-nav.is-open>*:nth-child(6){animation-delay:.25s}
  .primary-nav.is-open>*:nth-child(7){animation-delay:.3s}
}
`;
    const style = document.createElement("style");
    style.id = "maqa-motion";
    style.textContent = css;
    document.head.appendChild(style);
  }
  injectMotionStyles();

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

  // FAQ accordion: animates the height of each <details> open and closed.
  // Works with the native element, so keyboard and screen readers behave normally.
  function setupAccordions() {
    if (reducedMotion || !Element.prototype.animate) return;
    document.querySelectorAll(".faq-list details, .contact-faq-list details").forEach(details => {
      const summary = details.querySelector("summary");
      if (!summary) return;
      let animation = null;
      let targetOpen = details.open;
      summary.addEventListener("click", event => {
        event.preventDefault();
        const start = details.offsetHeight;
        if (animation) {
          animation.cancel();
          animation = null;
        }
        targetOpen = !targetOpen;
        let end;
        if (targetOpen) {
          details.classList.remove("is-closing");
          details.open = true;
          end = details.offsetHeight;
        } else {
          details.classList.add("is-closing");
          end = summary.offsetHeight + (details.offsetHeight - details.clientHeight);
        }
        details.style.overflow = "hidden";
        const current = details.animate(
          { height: [start + "px", end + "px"] },
          { duration: targetOpen ? 520 : 420, easing: "cubic-bezier(.22,1,.36,1)" }
        );
        animation = current;
        current.onfinish = () => {
          if (animation !== current) return;
          animation = null;
          if (!targetOpen) details.open = false;
          details.classList.remove("is-closing");
          details.style.overflow = "";
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        };
      });
    });
  }

  // Splits text into masked words so a headline can rise into place.
  // Keeps nested elements (such as coloured spans and line breaks) intact.
  function splitWords(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const inners = [];
    nodes.forEach(node => {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(" "));
          return;
        }
        const outer = document.createElement("span");
        outer.className = "mw";
        const inner = document.createElement("span");
        inner.className = "mw-i";
        inner.textContent = part;
        outer.appendChild(inner);
        frag.appendChild(outer);
        inners.push(inner);
      });
      node.parentNode.replaceChild(frag, node);
    });
    return inners;
  }

  function setupHero() {
    const h1 = document.querySelector(".home-hero h1, .page-hero h1, .contact-hero h1");
    if (h1) {
      const label = h1.textContent.replace(/\s+/g, " ").trim();
      const words = splitWords(h1);
      h1.setAttribute("aria-label", label);
      const tween = gsap.from(words, {
        yPercent: 118, duration: 1.15, ease: "expo.out", stagger: 0.06, delay: 0.12
      });
      // Safety net: the headline can never stay hidden.
      gsap.delayedCall(3.5, () => tween.progress(1));
    }
    gsap.from(".home-hero .eyebrow, .home-hero .hero-method", {
      y: 16, duration: 0.8, stagger: 0.08, ease: "power3.out", delay: 0.05
    });
    gsap.from(".home-hero .hero-copy, .home-hero .hero-capabilities, .home-hero .hero-actions, .home-hero .hero-proof", {
      y: 22, duration: 0.95, stagger: 0.1, ease: "expo.out", delay: 0.45
    });
  }

  // Scroll reveals use movement only, so content is never hidden by an animation.
  function setupReveals() {
    const items = gsap.utils.toArray("[data-reveal]").filter(el => !el.matches("h1"));
    if (!items.length) return;
    ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: batch => gsap.fromTo(batch,
        { y: 34 },
        { y: 0, duration: 1.05, ease: "expo.out", stagger: 0.09, overwrite: true, clearProps: "transform" })
    });
  }

  // Numbers count up when they scroll into view. The real value is always the final text.
  function setupCounters() {
    const selector = ".kitwe-bar-label strong, .about-research-stats strong, .supplier-stat-strip strong, .quota-number";
    document.querySelectorAll(selector).forEach(el => {
      const match = el.textContent.trim().match(/^(\d+(?:\.\d+)?)%$/);
      if (!match) return;
      const end = parseFloat(match[1]);
      const decimals = (match[1].split(".")[1] || "").length;
      const finalText = el.textContent;
      const counter = { value: 0 };
      ScrollTrigger.create({
        trigger: el, start: "top 92%", once: true,
        onEnter: () => gsap.to(counter, {
          value: end, duration: 1.7, ease: "power3.out",
          onUpdate: () => { el.textContent = counter.value.toFixed(decimals) + "%"; },
          onComplete: () => { el.textContent = finalText; }
        })
      });
    });
  }

  // Bars grow from zero to their real size when they come into view.
  function setupBars() {
    document.querySelectorAll(".kitwe-bar-track span").forEach(bar => {
      ScrollTrigger.create({
        trigger: bar, start: "top 92%", once: true,
        onEnter: () => {
          const width = bar.getBoundingClientRect().width;
          gsap.fromTo(bar, { width: 0 }, { width, duration: 1.5, ease: "expo.out", clearProps: "width" });
        }
      });
    });
    document.querySelectorAll(".quota-bar").forEach((bar, index) => {
      ScrollTrigger.create({
        trigger: bar.closest(".quota-chart") || bar, start: "top 85%", once: true,
        onEnter: () => {
          const height = bar.getBoundingClientRect().height;
          gsap.fromTo(bar, { height: 0 }, {
            height, duration: 1.4, ease: "expo.out", delay: index * 0.12, clearProps: "height"
          });
        }
      });
    });
  }

  function setupProgress() {
    const bar = document.createElement("div");
    bar.className = "maqa-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = "scaleX(" + ratio + ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function setupMotion() {
    // Content is visible by default. Every animation here is an enhancement:
    // reveals move content into place, and nothing waits on an animation to be seen.
    if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;
    try {
      gsap.registerPlugin(ScrollTrigger);
      const steps = [setupHero, setupReveals, setupCounters, setupBars, setupProgress];
      steps.forEach(step => {
        try { step(); } catch (error) { console.warn("Motion step skipped:", error); }
      });

      const faqIntro = document.querySelector(".faq-section .faq-intro");
      if (faqIntro) {
        gsap.from(faqIntro.children, {
          y: 16, duration: 0.8, stagger: 0.1, ease: "expo.out",
          scrollTrigger: { trigger: faqIntro, start: "top 88%", once: true }
        });
      }

      if (document.querySelector(".hero-orbit-one")) {
        gsap.to(".hero-orbit-one", {
          rotation: 18, y: 28, ease: "none",
          scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: 1 }
        });
      }

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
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
  }

  document.addEventListener("DOMContentLoaded", async () => {
    try {
      await loadComponents();
    } catch (error) {
      console.error("MAQA page initialisation:", error);
    }
    setupInteractions();
    setupAccordions();
    setupSmoothScroll();
    setupMotion();
    renderIcons();
  });
})();

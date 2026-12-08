(() => {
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
  function renderIcons() { if (window.lucide) window.lucide.createIcons(); }
  function setupInteractions() {
    document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());
    document.querySelectorAll("[data-preview-form]").forEach(form => {
      form.addEventListener("submit", event => {
        event.preventDefault();
        const feedback = form.querySelector(".form-feedback");
        if (feedback) feedback.textContent = "Preview only: your information has not been sent or stored. The secure submission service will be connected before launch.";
      });
    });
    const targets = document.querySelectorAll(".process-item,.audience-card,.service-card,.journey-item,.principle-grid article");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach(node => node.classList.add("js-reveal"));
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      }), { threshold: 0.12 });
      targets.forEach(node => observer.observe(node));
    }
  }
  document.addEventListener("DOMContentLoaded", async () => { await loadComponents(); setupInteractions(); renderIcons(); });
})();
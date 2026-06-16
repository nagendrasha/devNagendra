// Initialize page enhancements after the DOM is ready.
document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const nav = document.querySelector(".glass-nav");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link, .footer-links a");
  const themeToggle = document.getElementById("themeToggle");
  const scrollTopButton = document.getElementById("scrollTop");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const year = document.getElementById("year");
  const collapseEl = document.getElementById("mainNav");
  const bootstrapCollapse = collapseEl ? bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false }) : null;

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // AOS provides polished but lightweight scroll-based reveals.
  AOS.init({
    duration: 750,
    easing: "ease-out-cubic",
    once: true,
    offset: 80
  });

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle?.addEventListener("click", () => {
    const nextTheme = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  // Smoothly scroll to in-page anchors and close mobile navigation.
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || !targetId.startsWith("#")) {
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      bootstrapCollapse?.hide();
    });
  });

  window.addEventListener("scroll", () => {
    const isScrolled = window.scrollY > 24;
    nav?.classList.toggle("nav-scrolled", isScrolled);
    scrollTopButton?.classList.toggle("show", window.scrollY > 520);
    updateActiveNavLink();
  }, { passive: true });

  scrollTopButton?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Bootstrap validation classes give immediate, accessible feedback.
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      formStatus.textContent = "";
      return;
    }

    contactForm.classList.add("was-validated");
    formStatus.textContent = "Thanks, your message is ready to send. Connect this form to your backend or email service.";
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });

  updateActiveNavLink();

  function setTheme(theme) {
    html.setAttribute("data-bs-theme", theme);
    const icon = themeToggle?.querySelector("i");
    if (!icon) {
      return;
    }
    icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
  }

  function updateActiveNavLink() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const current = sections
      .filter((section) => section.offsetTop - 130 <= window.scrollY)
      .pop();

    document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
      link.classList.toggle("active", current?.id && link.getAttribute("href") === `#${current.id}`);
    });
  }
});

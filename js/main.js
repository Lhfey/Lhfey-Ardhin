document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".theme-toggle");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const savedTheme = localStorage.getItem("frame-theme");
  if (savedTheme === "dark") document.body.classList.add("dark");
  if (toggle) toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("frame-theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
  if (menu && nav) menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
});
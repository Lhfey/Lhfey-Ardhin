document.addEventListener("DOMContentLoaded", () => {
  const items = [...document.querySelectorAll(".gallery-item")];
  const filters = document.querySelectorAll(".filter-button");
  const box = document.getElementById("lightbox");
  if (!items.length || !box) return;
  const image = document.getElementById("lightbox-image");
  const title = document.getElementById("lightbox-title");
  const description = document.getElementById("lightbox-description");
  let visibleItems = items;
  let current = 0;
  function show(index) {
    current = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[current];
    image.src = item.dataset.full;
    image.alt = item.querySelector("img").alt;
    title.textContent = item.dataset.title;
    description.textContent = item.dataset.description;
  }
  function open(item) {
    visibleItems = items.filter(el => !el.classList.contains("hidden"));
    show(visibleItems.indexOf(item));
    box.classList.add("open");
    box.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function close() {
    box.classList.remove("open");
    box.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  items.forEach(item => item.addEventListener("click", () => open(item)));
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    items.forEach(item => item.classList.toggle("hidden", category !== "all" && item.dataset.category !== category));
  }));
  box.querySelector(".lightbox-close").addEventListener("click", close);
  box.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
  box.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
  box.addEventListener("click", event => { if (event.target === box) close(); });
  document.addEventListener("keydown", event => {
    if (!box.classList.contains("open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
});
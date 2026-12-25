(() => {
  const button = document.querySelector(".ga-menu-button");
  const menu = document.getElementById("ga-mobile-menu");
  if (!button || !menu) return;
  const close = (restoreFocus = false) => {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Abrir menú");
    menu.hidden = true;
    if (restoreFocus) button.focus();
  };
  button.addEventListener("click", () => {
    const opening = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(opening));
    button.setAttribute("aria-label", opening ? "Cerrar menú" : "Abrir menú");
    menu.hidden = !opening;
    if (opening) menu.querySelector("a")?.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") close(true);
  });
  document.addEventListener("click", (event) => {
    if (button.getAttribute("aria-expanded") === "true" && !menu.contains(event.target) && !button.contains(event.target)) close();
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });
  const desktop = window.matchMedia("(min-width: 981px)");
  desktop.addEventListener?.("change", (event) => { if (event.matches) close(); });
  const hero = document.querySelector(".ga-hero");
  const floating = document.querySelector("[data-ga-floating-wa]");
  if (hero && floating) {
    floating.classList.add("ga-floating-original");
    const observer = new IntersectionObserver(([entry]) => {
      floating.classList.toggle("ga-floating-visible", !entry.isIntersecting);
    }, { threshold: 0, rootMargin: "-70px 0px 0px 0px" });
    observer.observe(hero);
  }
})();

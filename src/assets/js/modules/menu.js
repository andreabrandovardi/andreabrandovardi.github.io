// Menu mobile: apre e chiude il pannello e aggiorna aria-expanded.
export function initMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.textContent = open ? "menu" : "chiudi";
    menu.classList.toggle("hidden", open);
  });
}

// Filtro per categoria nella griglia dei lavori. Legge/scrive #categoria nell'URL.
export function initFilter() {
  const buttons = [...document.querySelectorAll(".filter-btn")];
  const cards = [...document.querySelectorAll("#work-grid .card")];
  if (!buttons.length) return;

  const apply = (cat) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === cat)));
    cards.forEach((c) => { c.hidden = !(cat === "all" || c.dataset.category === cat); });
  };

  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      apply(b.dataset.filter);
      history.replaceState(null, "", b.dataset.filter === "all" ? location.pathname : "#" + b.dataset.filter);
    })
  );

  const wanted = location.hash.slice(1);
  if (wanted && buttons.some((b) => b.dataset.filter === wanted)) apply(wanted);
}

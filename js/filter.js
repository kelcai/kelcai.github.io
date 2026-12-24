// Filters the project grid. A link such as projects/index.html#personal opens with that filter on.
const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".grid li");

function show(filter) {
  const known = [...buttons].some((b) => b.dataset.filter === filter);
  const active = known ? filter : "all";
  buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === active));
  cards.forEach((c) => { c.hidden = active !== "all" && c.dataset.group !== active; });
}

buttons.forEach((b) => b.addEventListener("click", () => { location.hash = b.dataset.filter; }));
addEventListener("hashchange", () => show(location.hash.slice(1)));
show(location.hash.slice(1));

const theme = document.querySelector(".theme");
const preference = matchMedia("(prefers-color-scheme: dark)");
let savedTheme;
try { savedTheme = localStorage.getItem("an-wang-preview-theme"); } catch {}
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
}
setTheme(savedTheme ? savedTheme === "dark" : preference.matches);
theme.addEventListener("click", () => {
  const dark = theme.getAttribute("aria-pressed") !== "true";
  setTheme(dark);
  try { localStorage.setItem("an-wang-preview-theme", dark ? "dark" : "light"); } catch {}
});

const filters = [...document.querySelectorAll("[data-filter]")];
const groups = [...document.querySelectorAll("[data-group]")];

function applyFilter(mode) {
  for (const button of filters) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === mode));
  }
  for (const group of groups) {
    const cards = [...group.querySelectorAll(".paper-box")];
    if (mode === "selected") {
      let visibleCount = 0;
      for (const card of cards) {
        const show = card.dataset.selected === "true";
        card.hidden = !show;
        if (show) visibleCount++;
      }
      group.hidden = visibleCount === 0;
    } else if (mode === "all") {
      group.hidden = false;
      for (const card of cards) card.hidden = false;
    } else {
      const match = group.dataset.group === mode;
      group.hidden = !match;
      for (const card of cards) card.hidden = !match;
    }
  }
}

for (const button of filters) {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
}

applyFilter("selected");

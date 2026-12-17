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
const views = [...document.querySelectorAll("[data-view]")];

function applyFilter(mode) {
  for (const button of filters) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === mode));
  }
  for (const view of views) {
    view.hidden = view.dataset.view !== mode;
  }
}

for (const button of filters) {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
}

const allPubItems = [...document.querySelectorAll("#pub-all .all-pub-item")];
allPubItems.forEach((item, index) => {
  item.dataset.num = String(allPubItems.length - index);
});

applyFilter("selected");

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
  const num = String(allPubItems.length - index);
  item.dataset.num = num;
  item.id = `pub-${num}`;
});

let highlightTimer;
for (const link of document.querySelectorAll(".ro-cite-link[data-pub]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const num = link.dataset.pub;
    applyFilter("all");
    const target = document.getElementById(`pub-${num}`);
    if (!target) return;
    const pubSection = document.getElementById("publications");
    if (pubSection) pubSection.scrollIntoView({ behavior: "smooth", block: "start" });
    const pubView = document.getElementById("pub-all");
    if (pubView) {
      const topOffset = target.offsetTop - pubView.clientHeight / 2 + target.offsetHeight / 2;
      pubView.scrollTo({ top: Math.max(0, topOffset), behavior: "smooth" });
    }
    for (const el of allPubItems) el.classList.remove("is-highlighted");
    target.classList.add("is-highlighted");
    clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => target.classList.remove("is-highlighted"), 2200);
  });
}

applyFilter("selected");

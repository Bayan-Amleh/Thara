
async function loadComponent(id, path) {
  const el = document.getElementById(id);
  if (!el) return;

  const response = await fetch(path);
  el.innerHTML = await response.text();
}

async function init() {
  await loadComponent("header", "/components/header.html");
  await loadComponent("home", "/pages/Home/home.html");

  let current = location.pathname;

  if (current === "/") {
    current = "/index.html";
  }

  document.querySelectorAll("a[data-nav]").forEach((a) => {
    if (a.getAttribute("href") === current) {
      a.classList.add("is-active");
    }
  });
}

init();

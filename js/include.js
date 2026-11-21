async function loadComponent(id, path) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = await (await fetch(path)).text();
}

async function init() {
  await loadComponent("header", "/components/header.html");

  let current = location.pathname;
  if (current === "/") current = "/index.html";
  document.querySelectorAll("a[data-nav]").forEach((a) => {
    if (a.getAttribute("href") === current) a.classList.add("is-active");
  });
}

init();
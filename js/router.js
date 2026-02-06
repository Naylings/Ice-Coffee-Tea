const routes = {
  "/": "pages/home.html",
  "/menu": "pages/menu.html",
};

async function loadPage() {
  const app = document.getElementById("app");

  const hash = location.hash.replace("#", "") || "/";
  const [path, query] = hash.split("?");

  const page = routes[path];
  if (!page) {
    app.innerHTML = "<h2>404</h2>";
    return;
  }

  const res = await fetch(page);
  app.innerHTML = await res.text();

  // 🔽 scroll ke section jika ada
  if (query) {
    const params = new URLSearchParams(query);
    const sectionId = params.get("section");

    if (sectionId) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }
}

window.addEventListener("load", loadPage);
window.addEventListener("hashchange", loadPage);

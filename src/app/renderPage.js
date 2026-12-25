export function renderPage(pageContent) {
  const routeOutlet = document.querySelector("#route-outlet");

  if (!routeOutlet) {
    throw new Error("Элемент #route-outlet не найден");
  }

  routeOutlet.innerHTML = pageContent;
}

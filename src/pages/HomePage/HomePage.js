import "./HomePage.scss";

const requirementsUrl = "https://github.com/fullt1lt/Courses-Js_Vite/blob/main/project-requirements.md";

const sections = [
  {
    id: "html",
    items: [
      "scss", "root", "flex", "grid", "media", "animation", "position",
      "form", "iframe", "fonts", "icons", "images", "popup", "filter", "pages",
    ],
  },
  {
    id: "js",
    items: ["vite", "modules", "dom", "events", "validation", "storage", "api"],
  },
  {
    id: "publish",
    items: ["build", "pages"],
  },
];

function Progress() {
  const links = sections.map((section) => {
    return /*html*/ `
      <a class="progress__link" href="#${section.id}">
        <span data-i18n="${section.id}.title"></span>
        <span class="counter"><span data-count-for="${section.id}">0</span> / ${section.items.length}</span>
      </a>
    `;
  }).join("");

  return /*html*/ `
    <section class="progress" aria-labelledby="progress-title">
      <div class="progress__header">
        <h2 id="progress-title" data-i18n="overview.title"></h2>
        <output class="counter" id="total" aria-labelledby="progress-title"></output>
      </div>
      <progress id="progress-bar" aria-labelledby="progress-title" value="0"></progress>
      <nav data-i18n-label="overview.navigation">${links}</nav>
      <p data-i18n="overview.hint" id="progress-hint"></p>
      <p data-i18n="overview.complete" id="progress-complete" hidden></p>
    </section>
  `;
}

function RequirementsSection(section, index) {
  const rows = section.items.map((item) => {
    const key = `${section.id}.${item}`;

    return /*html*/ `
      <li>
        <label class="requirement">
          <input type="checkbox" name="requirement" value="${key}" />
          <span>
            <strong data-i18n="${key}.title"></strong>
            <span data-i18n="${key}.description"></span>
          </span>
        </label>
      </li>
    `;
  }).join("");

  const note = section.id === "html"
    ? '<p class="optional" data-i18n="html.optional"></p>'
    : "";

  return /*html*/ `
    <section class="requirements" id="${section.id}" aria-labelledby="${section.id}-title">
      <h2 id="${section.id}-title">
        <span class="section-number" aria-hidden="true">0${index + 1}</span>
        <span data-i18n="${section.id}.title"></span>
      </h2>
      <ul>${rows}</ul>
      ${note}
    </section>
  `;
}

export function HomePage() {
  return /*html*/ `
    <div class="assignment">
      <div class="overview">
        <h1 data-i18n="hero.title"></h1>
        <p class="description" data-i18n="hero.description"></p>
        <a class="source" href="${requirementsUrl}" hreflang="ru" target="_blank" rel="noopener noreferrer">
          <span data-i18n="hero.source"></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
        ${Progress()}
      </div>

      <div class="checklist">
        ${sections.map(RequirementsSection).join("")}
      </div>
    </div>
  `;
}

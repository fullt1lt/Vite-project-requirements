const themeKey = "course-project-theme";
const themes = ["system", "light", "dark"];
const darkScheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(preference) {
  let theme = preference;

  if (preference === "system") {
    theme = darkScheme.matches ? "dark" : "light";
  }

  document.documentElement.dataset.theme = theme;
}

export function initThemeSwitcher() {
  const buttons = document.querySelectorAll("button[data-theme]");
  const savedTheme = localStorage.getItem(themeKey);
  let preference = themes.includes(savedTheme) ? savedTheme : "system";

  function updateActiveButton() {
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.theme === preference);
    });
  }

  applyTheme(preference);
  updateActiveButton();

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      preference = button.dataset.theme;
      localStorage.setItem(themeKey, preference);
      applyTheme(preference);
      updateActiveButton();
    });
  });

  darkScheme.addEventListener("change", function () {
    if (preference === "system") {
      applyTheme(preference);
    }
  });
}

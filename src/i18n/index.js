import i18next from "i18next";
import cs from "./locales/cs.json";
import en from "./locales/en.json";
import ru from "./locales/ru.json";

const languageKey = "course-project-language";
const languages = ["en", "ru", "cs"];

export async function initI18n() {
  const savedLanguage = localStorage.getItem(languageKey);
  const language = languages.includes(savedLanguage) ? savedLanguage : "ru";

  await i18next.init({
    lng: language,
    fallbackLng: "en",
    supportedLngs: languages,
    resources: {
      en: { translation: en },
      ru: { translation: ru },
      cs: { translation: cs },
    },
  });

  document.documentElement.lang = i18next.resolvedLanguage;
}

export function translateInterface(root = document) {
  root.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.dataset.i18n;
    element.textContent = i18next.t(key);
  });

  root.querySelectorAll("[data-i18n-label]").forEach(function (element) {
    element.setAttribute("aria-label", i18next.t(element.dataset.i18nLabel));
  });
}

export function initLanguageSwitcher() {
  const buttons = document.querySelectorAll("button[data-language]");

  function updateActiveButton() {
    buttons.forEach(function (button) {
      const isActive = button.dataset.language === i18next.resolvedLanguage;
      button.setAttribute("aria-pressed", isActive);
    });
  }

  updateActiveButton();

  buttons.forEach(function (button) {
    button.addEventListener("click", async function () {
      await i18next.changeLanguage(button.dataset.language);
      const language = i18next.resolvedLanguage;

      localStorage.setItem(languageKey, language);
      document.documentElement.lang = language;
      translateInterface();
      updateActiveButton();
    });
  });
}

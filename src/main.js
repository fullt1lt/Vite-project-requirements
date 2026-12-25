import "@/styles/global.scss";
import { Footer, Header, Main } from "@/components/index.js";
import { renderPage } from "@/app/index.js";
import { HomePage } from "@/pages/index.js";
import {
  initI18n,
  initLanguageSwitcher,
  translateInterface,
} from "@/i18n/index.js";
import { initThemeSwitcher } from "@/theme/index.js";
import { initChecklist } from "@/checklist/index.js";

const appElement = document.querySelector("#app");

appElement.innerHTML = `
  ${Header()}
  ${Main()}
  ${Footer()}
`;

initThemeSwitcher();

await initI18n();
renderPage(HomePage());
translateInterface();
initLanguageSwitcher();
initChecklist();

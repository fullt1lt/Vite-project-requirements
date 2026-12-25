import "./Header.scss";

export function Header() {
  return /*html*/ `
    <header class="site-header" id="top">
      <a class="brand" href="#top">
        <span class="brand__mark" lang="en">JS</span>
        <span data-i18n="header.course"></span>
      </a>

      <div class="settings" role="group" data-i18n-label="settings.group">
        <div class="setting">
          <span id="language-label" data-i18n="settings.language"></span>
          <div class="switcher" role="group" aria-labelledby="language-label">
            <button type="button" data-language="ru" lang="ru">Русский</button>
            <button type="button" data-language="en" lang="en">English</button>
            <button type="button" data-language="cs" lang="cs">Čeština</button>
          </div>
        </div>

        <div class="setting">
          <span id="theme-label" data-i18n="settings.theme"></span>
          <div class="switcher" role="group" aria-labelledby="theme-label">
            <button type="button" data-theme="light" data-i18n="settings.light"></button>
            <button type="button" data-theme="dark" data-i18n="settings.dark"></button>
            <button type="button" data-theme="system" data-i18n="settings.system"></button>
          </div>
        </div>
      </div>
    </header>
  `;
}

# Учебный проект: переводы, темы и требования к итоговой работе

Это одностраничный пример для студентов курса JavaScript и Vite. На его основе можно посмотреть, как в обычном проекте на Vanilla JS организовать переключение языка и темы. Содержимое страницы - требования к итоговой работе: студент может прочитать их и отметить уже выполненные пункты. Полный текст требований находится в [документе курса](https://github.com/fullt1lt/Courses-Js_Vite/blob/main/project-requirements.md), ссылка на него есть и на странице.

Здесь можно переключаться между русским, английским и чешским языками. Тексты хранятся в отдельных JSON-файлах, а элементы страницы получают перевод по ключам `data-i18n`. Для оформления доступны светлая, тёмная и системная темы. Выбранные язык и тема сохраняются в `localStorage`; системная тема следует настройке устройства. Отметки в списке требований тоже сохраняются в браузере, а счётчики показывают текущий прогресс.

В списке 15 пунктов по HTML и SCSS, 7 по JavaScript и 2 шага по сборке и публикации. Этот сайт показывает задание и работу переключателей; требование сделать минимум две страницы относится к **итоговой работе студента**.

## Запуск

```bash
npm install
npm run dev
```

Команда `npm run build` создаёт готовую сборку в папке `dist`. Посмотреть её локально можно через `npm run preview`.

## Публикация на GitHub Pages

Команда `npm run deploy` собирает сайт и публикует его на GitHub Pages. Перед первым запуском у проекта должен быть Git-репозиторий с подключённым `origin`, к которому у вас есть доступ на запись.

1. Создайте на GitHub пустой репозиторий для этого проекта. Не добавляйте при создании README, чтобы первый `git push` прошёл без объединения историй.
2. В терминале откройте папку проекта, свяжите её с репозиторием и отправьте исходники:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

   Замените `USERNAME` и `REPOSITORY` на свои значения. Если проект уже находится в Git-репозитории с `origin`, этот шаг пропустите.

3. Опубликуйте собранный сайт:

   ```bash
   npm run deploy
   ```

   Скрипт из `package.json` выполняет `npm run build -- --base=./ && gh-pages -d dist`. Первая часть создаёт папку `dist` и записывает относительные пути к JS и CSS, чтобы сайт открывался по адресу репозитория. Вторая часть публикует содержимое `dist` в отдельную ветку `gh-pages`. Папка `dist` указана в `.gitignore`, поэтому в ветку `main` попадают исходники, а в `gh-pages` - готовый сайт.

4. Откройте настройки репозитория **Settings → Pages**. В разделе **Build and deployment** выберите **Deploy from a branch**, ветку **gh-pages** и папку **/(root)**. После публикации сайт будет доступен по адресу `https://USERNAME.github.io/REPOSITORY/`. Появление сайта может занять несколько минут.

После следующих изменений отправьте исходники в `main` через `git add`, `git commit` и `git push`, затем снова выполните `npm run deploy`. Сам `deploy` публикует только собранный сайт и не отправляет исходный код в `main`.

## Структура

```text
index.html
src/
  main.js
  components/
    index.js
    Header/
      Header.js
      Header.scss
      index.js
    Main/
      Main.js
      Main.scss
      index.js
    Footer/
      Footer.js
      Footer.scss
      index.js
  app/
    renderPage.js
    index.js
  pages/
    index.js
    HomePage/
      HomePage.js
      HomePage.scss
      index.js
  checklist/
    index.js
  i18n/
    index.js
    locales/
      ru.json
      en.json
      cs.json
  theme/
    index.js
  styles/
    _reset.scss
    _variables.scss
    global.scss
```

## 1. Как собрать страницу

В `index.html` есть пустой контейнер `<div id="app"></div>`. Откройте `src/main.js` и посмотрите, как в нём появляется содержимое страницы.

```js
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
```

Компоненты Header, Main и Footer создают оболочку. Main возвращает контейнер #route-outlet. HomePage из папки pages содержит задание и чек-лист. Функция renderPage() вставляет страницу в контейнер. Такая структура используется в лекциях 14 и 15.

Сначала создаём оболочку и запускаем initThemeSwitcher(). Затем дожидаемся await initI18n(), вставляем HomePage, переводим интерфейс через translateInterface() и подключаем обработчики кнопок и чек-листа. Алиас @ указывает на src и настроен в vite.config.js и jsconfig.json.

## 2. Как перевести один элемент

В HomePage.js элементы содержат ключи перевода, например data-i18n="hero.title". Словари ru.json, en.json и cs.json подключаются к i18next в initI18n(). Язык восстанавливается из localStorage, по умолчанию выбран русский. Запасной язык - английский, как в лекции 15.

translateInterface(root = document) находит элементы с data-i18n, получает текст через i18next.t(key) и записывает его в textContent. Атрибут data-i18n-label переводит aria-label. Обновляются также заголовок вкладки и подписи кнопок темы.

initLanguageSwitcher() подключает кнопки, которые мы выбрали для этого проекта. При нажатии обработчик дожидается i18next.changeLanguage(), сохраняет язык, обновляет html.lang и вызывает translateInterface(). Выбранная кнопка получает aria-pressed="true". В лекции обработчик подключён к select, здесь тот же порядок действий выполняется по клику на кнопку.

## 3. Как сменить тему

Откройте `src/styles/global.scss` и найдите переменную `--color-surface`. В `:root` у неё светлое значение, а в `:root[data-theme="dark"]` тёмное. В `HomePage.scss` раздел с требованиями использует `background: var(--color-surface)`.

Нажмите кнопку тёмной темы. Обработчик прочитает `dark` из `button.dataset.theme` и сохранит этот выбор в переменной `preference`. Функция `applyTheme()` из `src/theme/index.js` установит атрибут `data-theme="dark"` на элементе `<html>`. Браузер применит новые значения переменных сразу ко всем компонентам.

Когда выбрана кнопка системной темы, она остаётся выделенной, а в `localStorage` сохраняется `system`. Для выбора цвета JavaScript проверяет настройку устройства через `matchMedia()` и записывает в `data-theme` значение `light` или `dark`.

Стили компонентов лежат рядом с ними в SCSS-файлах. В global.scss через @use подключаются reset и variables. SCSS-переменные задают ширину контейнера и радиус, а CSS-переменные в :root меняются при переключении темы. Vite собирает SCSS с помощью пакета sass.

## 4. Как устроен список требований

В `src/pages/HomePage/HomePage.js` массив `sections` задаёт порядок разделов и пунктов. Например, для сетки в первом разделе строится ключ `html.grid`. Заголовок берётся из `html.grid.title`, пояснение из `html.grid.description`. Исходный документ открывается по ссылке `requirementsUrl`. Тексты хранятся в трёх локальных словарях и обновляются вручную при изменении задания.

Функция `initChecklist()` в `src/checklist/index.js` читает отметки из `localStorage`. У каждого пункта свой постоянный ключ, например `project-checklist:html.grid`. При смене языка заменяется текст, а флажок остаётся на месте. Значения счётчиков пересчитываются при открытии и при каждом изменении отметки.
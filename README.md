**Автор:** Климатов Павел  
**Учебное заведение:** IT Hub College  
**Группа:** 3ЭИТ-9.23

# Купец&Кo — лендинг на БЭМ

Статический лендинг пивного бара **«Купец&Кo»** (Красноярск), свёрстанный по методологии **БЭМ** без UI-фреймворков.

**Демо (GitHub Pages):** `https://klimatov.github.io/kupets-bem/`

## Описание

Одностраничный сайт-бар: hero с логотипом, «О нас», часы работы, 4 хита меню, карта и контакты. Тёмная тема, адаптивная вёрстка, плавный скролл и мобильное меню.

## Стек

- HTML5 (семантическая разметка)
- CSS3 (БЭМ, CSS-переменные)
- Vanilla JavaScript (бургер-меню, smooth scroll)

## Структура проекта

```
kupets-bem/
├── index.html
├── BEM_TREE.md              # декомпозиция блоков
├── images/                  # медиа-файлы
├── vendor/
│   └── normalize.css
├── common/
│   ├── variables.css        # CSS-переменные
│   └── page.css             # layout страницы
└── blocks/
    ├── header/              # шапка + header.js
    ├── hero/
    ├── about/
    ├── hours/
    ├── menu/
    ├── card/
    ├── location/
    ├── footer/
    ├── button/
    ├── link/
    └── theme-dark/          # блок для микса тёмной темы
```

## Локальный запуск

1. Клонировать репозиторий или открыть папку проекта.
2. Запустить локальный сервер (любой из вариантов):

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

3. Открыть в браузере: `http://localhost:8080`

Либо открыть `index.html` напрямую — все пути относительные.

## БЭМ в проекте

- **Блоки:** `header`, `hero`, `about`, `menu`, `card`, `footer`, `button`, `link`
- **Элементы:** `header__nav-item`, `card__title`, `hero__logo` и др.
- **Модификаторы:** `button--primary`, `link--nav`, `card--featured`, `header--open`
- **Микс:** `class="header theme-dark"` — два блока на одном узле

Подробнее: [BEM_TREE.md](./BEM_TREE.md)

## Автор

Павел Климатов · IThub · 2026

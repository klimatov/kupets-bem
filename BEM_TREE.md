# BEM-декомпозиция проекта «Купец&Кo»

## Блоки

| Блок | Назначение | Файл |
|------|------------|------|
| `page` | Обёртка страницы | `common/page.css` |
| `theme-dark` | Тёмная тема (микс) | `blocks/theme-dark/theme-dark.css` |
| `header` | Фиксированная шапка, навигация | `blocks/header/` |
| `hero` | Первый экран, логотип, CTA | `blocks/hero/` |
| `about` | Секция «О нас» | `blocks/about/` |
| `hours` | Часы работы | `blocks/hours/` |
| `menu` | Сетка хитов меню | `blocks/menu/` |
| `card` | Карточка блюда | `blocks/card/` |
| `location` | Яндекс-карта | `blocks/location/` |
| `footer` | Подвал, контакты, приложения | `blocks/footer/` |
| `button` | Кнопки и CTA | `blocks/button/` |
| `link` | Ссылки (навигация, контакты) | `blocks/link/` |

## Элементы (≥ 5)

| Класс | Блок | Описание |
|-------|------|----------|
| `header__logo-link` | header | Ссылка с логотипом |
| `header__nav-list` | header | Список пунктов навигации |
| `header__burger-line` | header | Полоска бургер-меню |
| `hero__tagline` | hero | Слоган под логотипом |
| `hero__actions` | hero | Группа кнопок CTA |
| `about__title` | about | Заголовок секции |
| `about__text` | about | Описание бара |
| `hours__schedule` | hours | Расписание работы |
| `card__price` | card | Цена блюда |
| `card__description` | card | Состав блюда |
| `footer__copyright` | footer | Копирайт |
| `page__main` | page | Основной контент |

## Модификаторы (≥ 3)

| Класс | Тип | Назначение |
|-------|-----|------------|
| `button--primary` | блок | Основная акцентная кнопка |
| `button--outline` | блок | Кнопка с обводкой |
| `button--small` | блок | Компактная кнопка |
| `link--nav` | блок | Пункт навигации в шапке |
| `link--contact` | блок | Контактная ссылка в footer |
| `link--external` | блок | Внешняя ссылка (VK) |
| `card--featured` | блок | Выделенная карточка (хит) |
| `header__nav--open` | элемент | Открытое мобильное меню (JS) |
| `header__burger-line--first-open` | элемент | Анимация бургера |

## Микс (≥ 1)

На одном DOM-узле совмещаются независимые блоки:

```html
<body class="page theme-dark">
<header class="header theme-dark">
<footer class="footer theme-dark">
```

- `page` — layout страницы
- `theme-dark` — тёмная цветовая схема (переопределяет локальные переменные)

## Структура экранов (~3 прокрутки)

| Экран | Секции |
|-------|--------|
| 1 | `header` + `hero` (100vh) |
| 2 | `about` + `hours` + `menu` |
| 3 | `location` + `footer` |

## Запрещённые практики (не используются)

- Каскадные селекторы `.block .elem`
- Селекторы по тегам для стилей блоков
- ID-селекторы для оформления
- Bootstrap, Tailwind, Font Awesome

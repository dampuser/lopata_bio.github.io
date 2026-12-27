# lopata / bio

Персональный сайт на GitHub Pages: софт на Rust для пиратской версии 266, devblog, языки и ссылки.

**Сайт:** https://dampuser.github.io/lopata_bio.github.io/  
**Репозиторий:** https://github.com/dampuser/lopata_bio.github.io

## Что на сайте

- Круглая аватарка и ник `lopata` с чёрно-белым непрерывным глитчем
- Пиксельный шрифт `Press Start 2P` на заголовках, кнопках и подписях
- Полоса фактов: направление, C++ 60%, C# 40%
- Секции: о себе, языки с анимированными полосами, проекты, devblog, связь
- Адаптивная вёрстка, мобильное меню, анимация появления при прокрутке

## Файлы

| Файл | Что лежит |
|---|---|
| `index.html` | Разметка, тексты, ссылки |
| `style.css` | Стили, палитра, глитч и анимации |
| `script.js` | Мобильное меню и появление блоков при прокрутке |
| `assets/avatar-profile.webp` | Аватар |
| `assets/favicon.svg` | Иконка вкладки |
| `assets/preview.svg` | Превью для соцсетей (`og:image`) |

## Что менять

Тексты и ссылки лежат прямо в `index.html`:
- ник и глитч: `<h1 class="glitch" data-text="lopata">lopata</h1>` — меняете оба значения
- аватар: `assets/avatar-profile.webp`
- проценты языков: `style="--pct:60; --d:.06s"` и `style="--pct:40; --d:.14s"`, а также подписи рядом
- ссылки: `https://discord.gg/HJRdHMHr5M` и `https://github.com/dampuser`

## Публикация

Скопируйте содержимое папки в корень репозитория `dampuser/lopata_bio.github.io` (ветка `main`).  
GitHub Pages уже включён: **Settings → Pages → Deploy from a branch → main / (root)**.

Через 1–3 минуты изменения появятся на https://dampuser.github.io/lopata_bio.github.io/.

## Заметки

- Шрифты грузятся с Google Fonts; без интернета будет системный моноширинный, глитч и анимации продолжат работать.
- Уважается `prefers-reduced-motion`: при включённом режиме уменьшения движения глитч и анимации отключаются.

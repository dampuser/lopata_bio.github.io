# lopata · bio — персональная страница на GitHub Pages

Тёмная био-страница в стиле guns.lol: аватар, ник с глитч-эффектом,
описание, карточка присутствия, ссылки и музыкальный плеер внизу.
Хостинг — бесплатный GitHub Pages, домен вида `ваш-логин.github.io`.

## Изменить данные

Всё содержимое — в одном файле **`data.js`** (объект `BIO` и `PAGE`).
HTML/CSS трогать не нужно.

| Что | Поле в `data.js` |
|---|---|
| Ник | `nickname` |
| Описание под ником | `bio` |
| Чипы (14 лет, Rust, devblog…) | `chips` |
| Аватар | `avatar` → файл в `assets/` |
| Верхняя плашка | `topline` |
| Карточка Discord | `status` (имя, статус, лайки) |
| Кнопки-ссылки | `links` |
| Музыка (трек, громкость) | `music` |
| Подвал | `footer` |
| Заголовок вкладки / SEO | `PAGE` |

### Музыка

Сейчас играет `assets/duvet.mp3`. Чтобы поставить свой трек:

1. Положите `.mp3` в папку `assets/`.
2. В `data.js` в блоке `music.tracks` укажите путь и название:

```js
music: {
  volume: 0.6,
  tracks: [
    { title: 'Название трека', artist: '', src: 'assets/my-track.mp3' }
  ]
}
```

Можно добавить несколько треков — кнопка «следующий» будет переключать их
по кругу. Браузеры не запускают звук автоматически: пользователь нажимает
плей на плеере или кнопку звука слева сверху. Кнопка звука сверху только
включает/выключает громкость.

### Свои картинки

1. Положите файл в `assets/` (например `assets/me.png`).
2. В `data.js`: `avatar: 'assets/me.png'`.
3. То же для аватара в карточке — `status.avatar`.

### Свои ссылки

В массиве `links` добавьте или измените записи:

```js
{ label: 'Telegram', href: 'https://t.me/твой_ник', icon: 'discord', tone: 'violet' }
```

Доступные иконки: `discord`, `github`. Для новой иконки добавьте её SVG
в объект `ICONS` в начале `script.js`.

---

## Как получить домен `ваш-логин.github.io`

### 1. Регистрация

<https://github.com/signup> — придумайте логин, он станет доменом
(например `lopata` → `https://lopata.github.io`).

### 2. Репозиторий

<https://github.com/new> → имя **`ВАШ_ЛОГИН.github.io`** → **Public** →
без README/.gitignore → **Create repository**.

### 3. Загрузка файлов

В репозитории: **Add file → Upload files** → перетащите всё содержимое
папки `bio-site` (`index.html`, `style.css`, `script.js`, `data.js`,
`README.md`, `.nojekyll` и папку `assets/`) → **Commit changes**.

Или через Git:

```bash
cd bio-site
git init
git add .
git commit -m "bio"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/ВАШ_ЛОГИН.github.io.git
git push -u origin main
```

### 4. Включить Pages

**Settings → Pages** → Source: `Deploy from a branch` →
Branch: `main`, папка `/ (root)` → **Save**.

Через 1–3 минуты откройте `https://ВАШ_ЛОГИН.github.io`.

---

## Заметки

- Счётчик просмотров и лайк хранятся в `localStorage` браузера —
  это локальная статистика, а не общая по всему сайту.
- Шрифты (`Press Start 2P`, `JetBrains Mono`) грузятся с Google Fonts,
  поэтому для точного вида нужен интернет. Без него будет системный моноширинный.
- Пасхалка: глитч-эффект на нике срабатывает периодически.
- Если открывается 404: проверьте, что репозиторий называется
  **`логин.github.io`**, он **Public**, выбран `main / (root)`,
  а `index.html` лежит в корне репозитория.

Когда получите GitHub-логин — сообщите, подставлю его в `PAGE.ogUrl`,
ссылку `GitHub` и картинку превью.

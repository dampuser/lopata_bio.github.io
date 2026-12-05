/* ============================================================
   data.js — ДАННЫЕ ВАШЕГО БИО
   ------------------------------------------------------------
   Меняйте только этот файл, чтобы обновить страницу.
   ============================================================ */

const BIO = {

  /* --- Основное --- */
  nickname:  'lopata',
  bio:       'Создаю стороннее ПО для Rust · devblog',
  subtitle:  'third-party software · rust devblog',
  avatar:    'assets/avatar-profile.webp',
  age:       14,

  /* --- Чипы под описанием --- */
  chips: ['14 лет', 'Rust', 'devblog', 'стороннее ПО'],

  /* --- Верхняя плашка --- */
  topline:   'Rust · devblog',

  /* --- Карточка Discord-статуса --- */
  status: {
    name:    'lopata',
    avatar:  'assets/avatar-discord.webp',
    state:   'Playing Rust',
    detail:  'делаю софт',
    online:  true,
    likes:   69
  },

  /* --- Ссылки (порядок = порядок кнопок) --- */
  links: [
    { label: 'Discord', href: 'https://discord.gg/HJRdHMHr5M', icon: 'discord', tone: 'violet' },
    { label: 'GitHub',  href: 'https://github.com/YOUR_LOGIN', icon: 'github',  tone: 'neutral' }
  ],

  /* --- Экран входа (click to enter) --- */
  entry: {
    enabled: true,
    text:    'click to enter...',
    hint:    'нажми в любом месте'
  },

  /* --- Музыка --- */
  music: {
    volume: 0.6,
    tracks: [
      { title: 'duvet', artist: 'now playing', src: 'assets/duvet.mp3' }
    ]
  },

  /* --- Подвал --- */
  footer: '© 2026 lopata',
  views:  2
};

/* Текст вкладки и SEO (обновляется из данных) */
const PAGE = {
  title:       'lopata · bio',
  description: 'lopata — создаю стороннее ПО для Rust (devblog).',
  themeColor:  '#0a0a0a',
  ogImage:     'assets/preview.svg',
  ogUrl:       'https://YOUR_LOGIN.github.io'
};

# Чайхана «Спутник» — сайт

React 19 + TypeScript + Vite, анимации — Motion, плавный скролл — Lenis. Без базы данных и авторизации.

## Запуск

```bash
npm install
npm run dev       # разработка
npm run build     # production-сборка в dist/
npm run preview   # проверить сборку локально
```

Папку `dist/` можно загрузить на любой статический хостинг (Netlify, Vercel, GitHub Pages, обычный хостинг). Сайт собран с относительными путями и работает из любой папки.

## Где менять данные

| Что | Файл |
|---|---|
| Телефон, Instagram, WhatsApp, ссылка на карту, график работы | `src/data/site.ts` |
| Блюда, описания, **цены** (`price: null` → «Цену уточняйте») | `src/data/menu.ts` |
| Фото галереи и подписи | `src/data/gallery.ts` |
| Все тексты сайта RU / KG | `src/i18n/dict.ts` |
| Цвета, шрифты, отступы | `src/styles/global.css` (переменные в `:root`) |

Чтобы показать цену, впишите число: `price: 450`. Чтобы добавить график работы — заполните `hours` в `site.ts`, блок появится в контактах автоматически.

## Перед публикацией на домене

В `index.html` замените `og:image` на абсолютный адрес (`https://ваш-домен/og.jpg`) и добавьте `<meta property="og:url">` и `<link rel="canonical">`.

## Структура

```
src/
  components/   Header, Hero, About, Menu, Gallery, Lightbox, Contacts, Footer, Curtain
  components/ui Button, Reveal (TextReveal, MaskImage, FadeUp), Ornament, Icons
  pages/        MenuPage (отдельная страница меню, #/menu)
  data/         site, menu, gallery — данные отдельно от интерфейса
  i18n/         словари RU/KG и контекст языка
  hooks/        маршрутизация с переходами, активная секция
  lib/          плавный скролл
public/img      оптимизированные фото заказчика (WebP), логотип без фона
```

## Деплой

Каждый push в `main` автоматически собирает сайт и публикует его на GitHub Pages (`.github/workflows/deploy.yml`).

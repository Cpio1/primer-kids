# «Бала әлемі» — демонстрационный сайт детского сада

Пример готового сайта детского сада для показа заказчикам.
Next.js 15 (App Router, статическая сборка) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide.
Двуязычный: казахский (по умолчанию) и русский, выбор сохраняется в `localStorage`.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в папку out/ (её можно открыть любым статическим сервером)
npm run lint
npm run typecheck
```

## Деплой

- **Vercel** — импортируйте репозиторий, настройки по умолчанию (`output: "export"`).
  Для canonical/Open Graph задайте `NEXT_PUBLIC_SITE_URL` (например `https://bala-alemi.kz`).
- **GitHub Pages** — опубликуйте папку `out/`. Если сайт открывается из подпапки
  (`https://user.github.io/repo/`), соберите с `NEXT_PUBLIC_BASE_PATH=/repo npm run build`.
  Файл `public/.nojekyll` уже добавлен.

## Разделы

Главная · О нас · Образовательные программы · Группы · Питание · Кружки · Педагоги ·
Галерея · Новости · Документы · Контакты.

На десктопе каждый раздел занимает один экран под фиксированной шапкой
(проверено на 1280×720, 1366×768, 1440×900, 1920×1080); если высоты не хватает —
обычная прокрутка. Мобильная версия — отдельные композиции (проверено на 320/375/390/430 px).

## Демо-режим

- Контакты не указаны: все кнопки связи (WhatsApp, телефон, Instagram, 2ГИС, «Записаться»)
  открывают окно «Это демонстрационный сайт» — никаких переходов на чужие номера и страницы.
- Новости, меню на неделю и карточки педагогов помечены как примеры.
- Раздел «Документы»: «Ссылка на документы появится в ближайшее время» — без ссылок.

## Где что редактировать

| Что | Где |
|---|---|
| Все тексты (KZ / RU) | `locales/kz.ts`, `locales/ru.ts` (общая структура, TypeScript проверит перевод) |
| Порядок разделов, режим работы | `lib/site.ts` |
| Фотографии | `public/images/**`, список и размеры — `lib/images.ts`, источники — `public/images/CREDITS.md` |
| Демо-окно контактов | `components/layout/DemoModal.tsx` |
| Цвета, шрифты, анимации | `app/globals.css` (`@theme`) |
| Иллюстрации и талисманы | `components/ui/Decor.tsx`, `components/ui/Characters.tsx` |

Чтобы превратить демо в сайт заказчика: заполните контакты, замените вызовы `useDemo()`
на реальные ссылки (`tel:`, `https://wa.me/…`, Instagram, 2ГИС) и подставьте фото педагогов.

## Структура

```
app/          layout (SEO, Open Graph, шрифты), page, icon.svg, robots, sitemap
components/
  layout/     Header, DesktopNav, MobileMenu, LangSwitch, Footer, FloatingWhatsApp, DemoModal
  sections/   Hero, About, Programs, Groups, Food, Clubs, Teachers, Gallery, News, Documents, Contacts
  gallery/    Lightbox (свайпы, стрелки, клавиатура)
  ui/         Decor, Characters, Logo, Photo, Reveal, SectionHeading, BrandIcons
lib/          i18n, hooks, site, images, asset (basePath)
locales/      kz.ts, ru.ts
public/images фото (WebP) и og-image.jpg
```

Шрифты Nunito и Manrope подключены локально (`@fontsource-variable`) и содержат все казахские буквы:
Ә Ғ Қ Ң Ө Ұ Ү Һ І. Тёмная тема отключена (`color-scheme: only light`), анимации учитывают
`prefers-reduced-motion`.

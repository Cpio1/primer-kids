/**
 * Демонстрационные данные детского сада «Бала әлемі».
 * Контакты намеренно не заполнены: на демо-сайте все кнопки связи открывают
 * окно «Это пример сайта». После получения данных от заказчика их задают здесь.
 */
export const site = {
  name: "Бала әлемі",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  hours: { opens: "07:30", closes: "18:30" },
  ages: "2–6",
  groups: 4,
} as const;

/**
 * Порядок и якоря разделов (шапка, мобильное меню, футер). Подписи — locales/*.ts → nav.
 * "top" — главный экран.
 */
export const sections = [
  "top",
  "about",
  "programs",
  "groups",
  "food",
  "clubs",
  "teachers",
  "gallery",
  "news",
  "documents",
  "contacts",
] as const;

export type SectionId = (typeof sections)[number];

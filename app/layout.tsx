import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import { STORAGE_KEY } from "@/lib/storage-key";
// Шрифты подключены локально (self-hosted). Подмножество cyrillic-ext содержит
// казахские буквы Ә Ғ Қ Ң Ө Ұ Ү Һ І — браузер загрузит его по unicode-range.
import "@fontsource-variable/nunito/wght.css";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";

const title = "«Бала әлемі» бөбекжай-балабақшасы | Детский сад «Бала әлемі»";
const description =
  "Демонстрационный сайт детского сада «Бала әлемі»: дети 2–6 лет, 4 группы, казахский и русский языки обучения, пятиразовое питание, кружки. Балабақшаға арналған сайт үлгісі.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: "Бала әлемі",
  keywords: ["детский сад", "балабақша", "Бала әлемі", "сайт для детского сада", "бөбекжай", "демо-сайт"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Бала әлемі",
    title,
    description,
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    images: [{ url: asset("/images/og-image.jpg"), width: 1200, height: 630, alt: "Бала әлемі" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [asset("/images/og-image.jpg")] },
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#CFEEFD",
  // "only light" запрещает браузерам затемнять сайт (тёмная тема отключена)
  colorScheme: "only light",
};

/** Если ранее выбран русский — скрываем контент до гидратации, чтобы не мелькал казахский текст. */
const langScript = `try{if(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})==="ru"){var d=document.documentElement;d.classList.add("i18n-pending");d.lang="ru";setTimeout(function(){d.classList.remove("i18n-pending")},1500)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" />
        <noscript
          dangerouslySetInnerHTML={{
            __html: '<style>[style*="opacity:0"]{opacity:1!important;transform:none!important;clip-path:none!important}</style>',
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

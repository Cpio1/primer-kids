import type { NextConfig } from "next";

/**
 * Статическая сборка (папка out/) — подходит и для Vercel, и для GitHub Pages.
 * Для GitHub Pages в подпапке репозитория задайте NEXT_PUBLIC_BASE_PATH, например "/bala-alemi".
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  // Фото заранее оптимизированы (WebP, подходящий размер) — см. public/images/CREDITS.md
  images: { unoptimized: true },
};

export default nextConfig;

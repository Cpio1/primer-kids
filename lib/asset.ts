/**
 * Путь к файлу из public/ с учётом basePath (GitHub Pages в подпапке).
 * next/image с unoptimized не добавляет basePath к строковым src сам.
 */
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string) {
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`, changeFrequency: "monthly", priority: 1 }];
}

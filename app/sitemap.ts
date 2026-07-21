import type { MetadataRoute } from "next";
import { WINDOWS } from "@/lib/desktop";
import { CASE_STUDIES } from "@/lib/content";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://product-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const roots = ["/", ...WINDOWS.map((w) => w.route)].map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date("2026-07-20"),
  }));
  const work = CASE_STUDIES.map((cs) => ({
    url: `${BASE}/work/${cs.slug}`,
    lastModified: new Date("2026-07-20"),
  }));
  return [...roots, ...work];
}

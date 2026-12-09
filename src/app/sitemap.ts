import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site";

const routes = [
  { path: "/", priority: 1 },
  { path: "/contact", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}

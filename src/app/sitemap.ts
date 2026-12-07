import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/work",
    "/about",
    "/tencio",
    "/contact",
    "/services",
    ...projects.map((p) => `/work/${p.slug}`),
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}

import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

const routes = ["", "/services", "/gallery", "/about", "/contact", "/book"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}

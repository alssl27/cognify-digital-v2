import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { articles } from "@/lib/content/articles";
import { projects } from "@/lib/content/projects";
import { services } from "@/lib/content/services";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/services", "/portfolio", "/about", "/insights", "/contact", "/privacy", "/cookies"];
  const routes = [
    ...staticRoutes.map((path) => ({ path, priority: path === "" ? 1 : 0.8, changeFrequency: "monthly" as const })),
    ...services.map((service) => ({ path: `/services/${service.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    ...projects.map((project) => ({ path: `/portfolio/${project.slug}`, priority: 0.75, changeFrequency: "monthly" as const })),
    ...articles.map((article) => ({ path: `/insights/${article.slug}`, priority: 0.65, changeFrequency: "yearly" as const })),
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route.path || "/"),
    lastModified: new Date("2026-12-07"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

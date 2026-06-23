import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/company";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/sectors", "/quality", "/capacity", "/environmental-policy", "/news", "/contact"];
  return [
    ...routes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "monthly" as const : "yearly" as const, priority: route === "" ? 1 : .7 })),
    ...services.map((service) => ({ url: `${siteUrl}/services/${service.slug}`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: .8 })),
  ];
}

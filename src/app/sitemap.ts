import { MetadataRoute } from "next";
import { DIVISIONS, FEATURED_PRODUCTS } from "@/data/companyData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://waveelectroling.com";

  const staticPages = [
    "",
    "/about",
    "/services",
    "/products",
    "/projects",
    "/industries",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const divisionPages = DIVISIONS.map((d) => ({
    url: `${baseUrl}/services/${d.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const productPages = FEATURED_PRODUCTS.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...divisionPages, ...productPages];
}

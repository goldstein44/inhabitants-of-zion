import { MetadataRoute } from "next";
import { impactStories } from "@/data/impact-stories";
import { siteConfig } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.website;

  const staticPages = [
    "",
    "/about",
    "/programmes",
    "/impact",
    "/get-involved",
    "/donate",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const impactPages = impactStories.map((story) => ({
    url: `${baseUrl}/impact/${story.slug}`,
    lastModified: new Date(story.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...impactPages];
}
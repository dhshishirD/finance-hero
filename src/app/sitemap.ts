import type { MetadataRoute } from "next";
import { COMPENDIUM_ENTRIES } from "@/data/compendium";
import { TOOL_GUIDES } from "@/data/toolGuides";
import { FINANCE_STORIES } from "@/data/stories";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://finance-hero.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/simulator",
    "/tools",
    "/learn",
    "/stories",
    "/about",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const toolRoutes = TOOL_GUIDES.map((tool) => ({
    url: `${BASE_URL}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const compendiumRoutes = COMPENDIUM_ENTRIES.map((entry) => ({
    url: `${BASE_URL}/learn/${entry.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const storyRoutes = FINANCE_STORIES.map((story) => ({
    url: `${BASE_URL}/stories/${story.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...toolRoutes, ...compendiumRoutes, ...storyRoutes];
}

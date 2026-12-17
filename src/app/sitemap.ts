import type { MetadataRoute } from "next";
import { COMPENDIUM_ENTRIES } from "@/data/compendium";
import { TOOL_GUIDES } from "@/data/toolGuides";
import { FINANCE_STORIES } from "@/data/stories";
import { US_STATES } from "@/data/usStates";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/simulator",
    "/tools",
    "/states",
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

  const stateRoutes = US_STATES.map((st) => ({
    url: `${BASE_URL}/states/${st.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes, ...stateRoutes, ...compendiumRoutes, ...storyRoutes];
}

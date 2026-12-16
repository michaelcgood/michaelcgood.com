import type { MetadataRoute } from "next";
import { SITE_URL, nccoe, guardrails, mcpStudy } from "@/content/site";

export const dynamic = "force-static";

const BUILT = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    [nccoe.path, 0.9],
    [mcpStudy.path, 0.9],
    [guardrails.path, 0.9],
    ["/research/", 0.8],
    ["/speaking/", 0.8],
    ["/advisory/", 0.8],
  ];
  return pages.map(([path, priority]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: BUILT,
    changeFrequency: "monthly",
    priority,
  }));
}

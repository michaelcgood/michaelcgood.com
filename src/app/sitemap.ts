import type { MetadataRoute } from "next";
import { SITE_URL, nccoe, guardrails, mcpStudy, devsecops } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, string?][] = [
    ["/", 1],
    [nccoe.path, 0.9, nccoe.date],
    [mcpStudy.path, 0.9, mcpStudy.review.noted],
    [guardrails.path, 0.9, guardrails.date],
    ["/research/", 0.8],
    [devsecops.path, 0.6, devsecops.republished],
    ["/speaking/", 0.8],
    ["/advisory/", 0.8],
  ];
  return pages.map(([path, priority, date]) => ({
    url: `${SITE_URL}${path}`,
    // Only dated documents carry lastmod; a build timestamp on every page tells crawlers nothing.
    ...(date ? { lastModified: date } : {}),
    changeFrequency: "monthly",
    priority,
  }));
}

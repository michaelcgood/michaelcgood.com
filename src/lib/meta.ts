import type { Metadata } from "next";
import { SITE_URL, person } from "@/content/site";
import { ogCards, type OgSlug } from "@/lib/ogCards";
import { ogSize } from "@/lib/og";

export function ogImages(slug: OgSlug) {
  return [{ url: `/og/${slug}.png`, ...ogSize, alt: ogCards[slug].alt, type: "image/png" }];
}

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  og,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  og: OgSlug;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: person.name,
      locale: "en_US",
      type,
      images: ogImages(og),
    },
    twitter: { card: "summary_large_image", title, description, images: ogImages(og) },
  };
}

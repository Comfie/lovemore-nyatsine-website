import type { MetadataRoute } from "next";
import { siteUrl } from "./site";
import { stories } from "./stories/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/savings-book` },
    { url: `${siteUrl}/stories`, lastModified: stories[0].date },
    ...stories.map((story) => ({
      url: `${siteUrl}/stories/${story.slug}`,
      lastModified: story.date,
      images: [`${siteUrl}/stories/${story.slug}.jpg`],
    })),
  ];
}

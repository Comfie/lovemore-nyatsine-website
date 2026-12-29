import type { MetadataRoute } from "next";
import { coverSrc, seriesBooks } from "./mbegu-series/books";
import { siteUrl } from "./site";
import { stories } from "./stories/stories";
import { tools } from "./tools/tools";
import { papers } from "./white-papers/papers";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/savings-book` },
    ...(process.env.ASSISTANT_ON === "yes" ? [{ url: `${siteUrl}/zano` }] : []),
    {
      url: `${siteUrl}/mbegu-series`,
      images: seriesBooks.map((book) => `${siteUrl}${coverSrc(book)}`),
    },
    { url: `${siteUrl}/books` },
    { url: `${siteUrl}/tools` },
    ...tools.map((tool) => ({ url: `${siteUrl}/tools/${tool.slug}` })),
    { url: `${siteUrl}/videos` },
    { url: `${siteUrl}/photos` },
    { url: `${siteUrl}/white-papers`, lastModified: papers[0].date },
    ...papers.map((paper) => ({
      url: `${siteUrl}/white-papers/${paper.slug}`,
      lastModified: paper.date,
    })),
    { url: `${siteUrl}/stories`, lastModified: stories[0].date },
    ...stories.map((story) => ({
      url: `${siteUrl}/stories/${story.slug}`,
      lastModified: story.date,
      images: [`${siteUrl}/stories/${story.slug}.jpg`],
    })),
  ];
}

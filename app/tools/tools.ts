import { coverSrc, seriesBooks } from "../mbegu-series/books";
import { loadMap } from "./kit/load-map";
import type { Tool } from "./kit/parts";
import { readinessCheck } from "./kit/readiness-check";

// To add a tool: put its file in kit, then add it here on the day its book is
// on sale. The Tools page, its own page and the sitemap follow from this list.
export const tools: Tool[] = [loadMap, readinessCheck];

export const toolBySlug = (slug: string) =>
  tools.find((tool) => tool.slug === slug);

export function bookOf(tool: Tool) {
  const book = seriesBooks.find((item) => item.slug === tool.book)!;
  return {
    title: book.title,
    cover: coverSrc(book),
    kindle: book.kindle,
    paperback: book.paperback,
  };
}

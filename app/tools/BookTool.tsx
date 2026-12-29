"use client";

import { useEffect, useRef } from "react";
import { mountTool, toolHtml } from "./kit/engine";
import { bookOf, toolBySlug } from "./tools";

export function BookTool({ slug }: { slug: string }) {
  const root = useRef<HTMLDivElement>(null);
  const tool = toolBySlug(slug)!;

  useEffect(() => {
    if (root.current) return mountTool(root.current, tool);
  }, [tool]);

  return (
    <div
      ref={root}
      className="tk"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: toolHtml(tool, bookOf(tool)) }}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";
import { toolHtml } from "./markup";
import { mountSavingsBook } from "./mount";

const html = { __html: toolHtml };

export function SavingsBook() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (root.current) return mountSavingsBook(root.current);
  }, []);

  return (
    <div
      ref={root}
      className="sb"
      suppressHydrationWarning
      dangerouslySetInnerHTML={html}
    />
  );
}

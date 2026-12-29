"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { mountAssistant } from "./widget";
import "./assistant.css";

// The button in the corner of every page, or with `page` the open chat on /zano.
export function Assistant({ page = false }: { page?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const here = page || path !== "/zano";

  useEffect(() => {
    if (here && root.current) return mountAssistant(root.current, { page });
  }, [here, page]);

  return here ? <div ref={root} className="ask" /> : null;
}

"use client";

import { useEffect } from "react";

// These parts used to be on the home page. Links to them that people have
// already shared, such as /#photos, still open the right page.
const moved: Record<string, string> = {
  "#white-papers": "/white-papers",
  "#videos": "/videos",
  "#photos": "/photos",
  "#savings-book": "/savings-book",
};

export function OldLinks() {
  useEffect(() => {
    const go = () => {
      const page = moved[window.location.hash];
      if (page) window.location.replace(page);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  return null;
}

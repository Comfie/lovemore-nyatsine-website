"use client";

import Image from "next/image";
import { useRef } from "react";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
};

export function PhotoCarousel({ photos }: { photos: Photo[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollByPage(direction: 1 | -1) {
    const track = trackRef.current;
    track?.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Lovemore Nyatsine"
    >
      <ul className="carousel-track" ref={trackRef} tabIndex={0}>
        {photos.map((photo) => (
          <li key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 767px) 80vw, 600px"
            />
            {photo.credit && (
              <span className="carousel-credit">Photo: {photo.credit}</span>
            )}
          </li>
        ))}
      </ul>
      <div className="carousel-controls">
        <button
          type="button"
          aria-label="Previous photos"
          onClick={() => scrollByPage(-1)}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next photos"
          onClick={() => scrollByPage(1)}
        >
          →
        </button>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState, ViewTransition } from "react";
import type { ProjectSection } from "@/data/projects";

export default function ProjectSections({
  sections, alt, slug,
}: {
  sections: ProjectSection[];
  alt: string;
  slug: string;
}) {
  const photos = sections.flatMap((section) => section.images);
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const total = photos.length;

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const step = event.key === "ArrowLeft" ? -1 : 1;
        setIndex(i => (i + step + total) % total);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [total]);

  const move = (step: number) => setIndex(i => (i + step + total) % total);
  const photo = photos[index];

  return (
    <figure className="min-w-0">
      <div
        className="relative h-[min(118vw,calc(100svh-13rem))] min-h-48 [touch-action:pan-y_pinch-zoom] select-none md:h-[calc(100svh-12rem)]"
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          start.current = { x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={e => {
          if (!start.current || !e.isPrimary) return;
          const dx = e.clientX - start.current.x;
          const dy = e.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
            move(dx < 0 ? 1 : -1);
          } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
            const rect = e.currentTarget.getBoundingClientRect();
            move(e.clientX < rect.left + rect.width / 2 ? -1 : 1);
          }
        }}
      >
        <ViewTransition name={`project-${slug}`} share="project-morph">
          <div className="absolute inset-0">
            <Image key={photo.src} src={photo.src} fill
              alt={`${alt} — ${index + 1}`}
              preload={index === 0} draggable={false}
              sizes="92vw" className="object-contain" />
          </div>
        </ViewTransition>
        {total > 1 && (
          <>
            <div aria-hidden className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize" />
            <div aria-hidden className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize" />
            <Image src={photos[(index + 1) % total].src} alt="" width={1} height={1}
              loading="eager" fetchPriority="low" className="pointer-events-none absolute opacity-0" />
          </>
        )}
      </div>
      <figcaption className="mt-2 flex items-center justify-between gap-3 text-[14px] leading-snug md:mt-4 md:text-[16px]">
        <h1 className="font-medium">{alt}</h1>
        {total > 1 && (
          <div className="flex shrink-0 items-center gap-1 text-sm tabular-nums">
            <button type="button" aria-label="Previous photo" className="size-10 cursor-pointer" onClick={() => move(-1)}>←</button>
            <span aria-live="polite" aria-atomic="true">{index + 1} / {total}</span>
            <button type="button" aria-label="Next photo" className="-mr-3 size-10 cursor-pointer" onClick={() => move(1)}>→</button>
          </div>
        )}
      </figcaption>
    </figure>
  );
}

import Image from "next/image";
import { ViewTransition } from "react";
import type { ProjectSection } from "@/data/projects";

export default function ProjectSections({
  sections, alt, slug,
}: {
  sections: ProjectSection[];
  alt: string;
  slug: string;
}) {
  return (
    <div className="project-photos">
      {sections.flatMap(section => section.images).map((photo, i) => {
        const image = (
          <Image
            key={photo.src}
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={`${alt} — ${i + 1}`}
            preload={i === 0}
            sizes="(min-width: 1920px) 954px, (min-width: 900px) 50vw, 92vw"
            className="block h-auto w-full"
          />
        );
        return i === 0 ? (
          <ViewTransition key={photo.src} name={`project-${slug}`} share="project-morph">
            <div>{image}</div>
          </ViewTransition>
        ) : image;
      })}
    </div>
  );
}

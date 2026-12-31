import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { projects } from "@/data/projects";
import Intro from "./_components/Intro";

export default function Home() {
  return (
    <main className="flex-1">
      <Intro />
      <h1 className="sr-only">Studio TAMA — Projects</h1>
      <div className="home-gallery">
        {projects.map((project) => (
          <ViewTransition
            key={project.slug}
            name={`project-${project.slug}`}
            share="project-morph"
          >
            <Link href={`/projects/${project.slug}`}>
              <Image
                src={project.cover.src}
                alt={`${project.name} ${project.place}`}
                fill
                sizes="(min-width: 1920px) 566px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                className="object-cover"
              />
            </Link>
          </ViewTransition>
        ))}
      </div>
      <style>{`
        body:has(.home-gallery) .site-header > .wrap,
        .home-gallery {
          width: 100%;
          max-width: 1920px;
          margin-inline: auto;
          padding-inline: clamp(20px, 4vw, 80px);
        }
        .home-gallery {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(36px, 4vw, 80px) clamp(20px, 1.8vw, 36px);
          padding-block: clamp(40px, 6vw, 116px) clamp(72px, 8vw, 144px);
        }
        .home-gallery > a {
          display: block;
          position: relative;
          aspect-ratio: 3 / 4;
          background: var(--tint);
          outline-offset: 5px;
        }
        @media (min-width: 640px) {
          .home-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (min-width: 1024px) {
          .home-gallery { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
      `}</style>
    </main>
  );
}

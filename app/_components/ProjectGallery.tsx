import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { projects } from "@/data/projects";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatProjectDate(date: string) {
  const [year, month] = date.split(".");
  const label = MONTHS[Number(month) - 1];
  return label ? `${label}, ${year}` : year;
}

export default function ProjectGallery() {
  return (
    <main className="project-archive flex-1">
      <h1 className="sr-only">Studio TAMA — Projects</h1>
      <div className="home-gallery">
        {projects.map((project, index) => (
          <Link key={project.slug} href={`/projects/${project.slug}`}>
            <span className="gallery-caption">
              {project.displayName}<span className="gallery-date">, {formatProjectDate(project.date)}</span>
            </span>
            <ViewTransition name={`project-${project.slug}`} share="project-morph">
              <span className="gallery-photo">
                <Image
                  src={project.cover.src}
                  alt=""
                  fill
                  loading={index < 3 ? "eager" : "lazy"}
                  sizes="(min-width: 1920px) 566px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                  className="object-cover"
                />
              </span>
            </ViewTransition>
          </Link>
        ))}
      </div>
      <style>{`
        body:has(.project-archive) .site-header > .wrap,
        .project-archive {
          width: 100%;
          max-width: 1920px;
          margin-inline: auto;
          padding-inline: clamp(20px, 4vw, 80px);
        }
        .project-archive { padding-top: clamp(40px, 6vw, 116px); }
        .home-gallery {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(36px, 4vw, 80px) clamp(20px, 1.8vw, 36px);
          padding-bottom: clamp(72px, 8vw, 144px);
        }
        .home-gallery > a {
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          min-width: 0;
          outline-offset: 5px;
        }
        .gallery-photo {
          display: block;
          position: relative;
          flex: none;
          width: 100%;
          aspect-ratio: 3 / 4;
          background: var(--tint);
        }
        .gallery-caption {
          display: block;
          margin-bottom: clamp(10px, 0.8vw, 15px);
          font-size: clamp(14px, 1.05vw, 16px);
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: -0.01em;
          overflow-wrap: anywhere;
        }
        .gallery-date { color: var(--mute); }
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

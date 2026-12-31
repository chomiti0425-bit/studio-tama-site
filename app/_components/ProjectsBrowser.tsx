"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ReactNode, useState } from "react";
import { type Project, projects, projectYear } from "@/data/projects";

export default function ProjectsBrowser({ children }: { children: ReactNode }) {
  const params = useSearchParams();
  if (params.get("view") !== "index") return children;

  return (
    <main className="wrap flex-1 pb-20 md:pb-28">
      <h1 className="sr-only">Studio TAMA — Project Index</h1>
      <nav aria-label="Project view" className="flex h-[clamp(40px,6vw,116px)] items-center justify-end text-sm font-normal">
        <Link href="/" className="py-2 text-neutral-600 hover:text-ink">Grid</Link>
      </nav>
      <ProjectIndex list={projects} />
    </main>
  );
}

// 목록(Index) 보기: 표처럼 한 줄에 하나씩. 큰 화면에서는 마우스를 올린 프로젝트 사진이 오른쪽에 보여요.
function ProjectIndex({ list }: { list: Project[] }) {
  const [hovered, setHovered] = useState<Project | undefined>(list[0]);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="grid grid-cols-[2.25rem_1fr_auto] gap-x-3 border-b border-line pb-2 text-[13px] text-mute md:grid-cols-[2.25rem_2fr_1.2fr_1.2fr_3rem]">
          <span>No.</span>
          <span>Project</span>
          <span className="hidden md:block">Type</span>
          <span className="hidden md:block">Location</span>
          <span className="text-right">Year</span>
        </div>
        {list.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            onMouseEnter={() => setHovered(project)}
            onFocus={() => setHovered(project)}
            className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-3 border-b border-line py-3.5 text-[15px] transition-colors md:grid-cols-[2.25rem_2fr_1.2fr_1.2fr_3rem]"
          >
            <span className="tabular-nums text-mute">
              {String(projects.indexOf(project) + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="font-semibold">
                <span className="inline-block w-0 overflow-hidden align-bottom transition-all duration-300 group-hover:mr-1 group-hover:w-[0.6em]">
                  *
                </span>
                {project.name}
              </span>
              <span className="ml-2 text-mute">{project.place}</span>
            </span>
            <span className="hidden text-mute md:block">{project.type}</span>
            <span className="hidden text-mute md:block">
              {project.location ?? "—"}
            </span>
            <span className="text-right tabular-nums text-mute">
              {projectYear(project)}
            </span>
          </Link>
        ))}
      </div>

      <div className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[3/4] overflow-hidden rounded-soft bg-tint">
            {list.map((project) => (
              <Image
                key={project.slug}
                src={project.cover.src}
                alt=""
                fill
                sizes="33vw"
                className={`object-cover transition-opacity duration-500 ${
                  project === hovered ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          {hovered && (
            <p className="mt-3 text-[15px] text-mute">
              {hovered.type} · {hovered.area ?? hovered.location ?? hovered.date}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

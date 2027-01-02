import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjectGallery, projects } from "@/data/projects";
import { pressFor } from "@/data/press";
import ProjectSections from "../../_components/ProjectSections";
import Lang from "../../_components/Lang";

type Props = {
  params: Promise<{ slug: string }>;
};

// 프로젝트 목록에 있는 slug만 페이지로 만들고, 나머지 주소는 404로 보냅니다.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.displayName,
    description: project.concept?.lead ?? project.concept?.body[0],
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const alt = project.displayName;
  const press = pressFor(project.slug);

  const details = [
    { label: "Client", value: project.client },
    { label: "Type", value: project.type },
    { label: "Location", value: project.location },
    { label: "Date", value: project.date },
    { label: "Floor Area", value: project.area },
    { label: "Photo", value: project.photo },
  ].filter((detail) => detail.value);

  const gallery = [{ images: getProjectGallery(project) }];

  return (
    <main className="project-view flex-1 text-[14px] font-normal">
      <h1 className="project-title">{alt}</h1>
      <div className="project-spread">
        <aside className="project-notes">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 leading-relaxed">
            {details.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="text-neutral-500">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {(project.concept || project.sections.some(s => s.title || s.text) || press.length > 0) && (
            <details className="group mt-4">
              <summary className="flex w-fit cursor-pointer items-center gap-2 py-2">
                More info
                <span aria-hidden className="group-open:hidden">+</span>
                <span aria-hidden className="hidden group-open:inline">−</span>
              </summary>
              <div className="max-w-prose space-y-8 text-[15px] leading-relaxed">
                {project.concept && (
                  <div className="max-w-prose">
                    {project.concept.title && (
                      <h2 className="font-semibold">
                        <Lang
                          en={project.concept.title}
                          ko={project.concept.ko?.title}
                        />
                      </h2>
                    )}
                    {project.concept.lead && (
                      <p className="mt-3 text-[15px] leading-[1.75]">
                        <Lang
                          en={project.concept.lead}
                          ko={project.concept.ko?.lead}
                        />
                      </p>
                    )}
                    <Lang
                      as="div"
                      className="mt-5 space-y-4 text-[15px] leading-[1.85] text-ink/75"
                      en={project.concept.body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      ko={project.concept.ko?.body?.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    />
                  </div>
                )}
                {project.sections.map((section, i) => (section.title || section.text) && (
                  <section key={i}>
                    <h2 className="mb-2 font-medium">{section.title}</h2>
                    <Lang as="p" en={section.text} ko={section.textKo} />
                  </section>
                ))}
                {press.length > 0 && (
                  <section>
                    <h2 className="mb-2 font-medium">Press</h2>
                    {press.map((item, i) => (
                      <p key={i}>{[item.publication, item.kind, item.issue, item.note].filter(Boolean).join(", ")}</p>
                    ))}
                  </section>
                )}
              </div>
            </details>
          )}
        </aside>
        <ProjectSections sections={gallery} alt={alt} slug={slug} />
      </div>
      <nav aria-label="Projects" className="mt-16 grid grid-cols-[1fr_auto_1fr] items-center gap-4 pb-12 text-[13px] md:mt-24 md:text-[14px]">
        <Link className="truncate" href={`/projects/${prev.slug}`}>← {prev.displayName}</Link>
        <Link href="/">Projects</Link>
        <Link className="truncate text-right" href={`/projects/${next.slug}`}>{next.displayName} →</Link>
      </nav>
      <style>{`
        body:has(.project-view) .site-header > .wrap, .project-view {
          width: 100%;
          max-width: 1920px;
          margin-inline: auto;
          padding-inline: clamp(20px, 4vw, 80px);
        }
        .project-title {
          margin-block: clamp(40px, 7vw, 124px) clamp(36px, 7.5vw, 132px);
          font-size: clamp(28px, 3.7vw, 68px);
          font-weight: 500;
          line-height: 1.12;
          letter-spacing: -0.035em;
          text-wrap: balance;
          overflow-wrap: anywhere;
        }
        .project-spread { display: grid; gap: 28px; align-items: start; }
        .project-photos { display: grid; gap: clamp(8px, .8vw, 16px); min-width: 0; }
        .project-notes { min-width: 0; overflow-wrap: anywhere; }
        .project-notes details[open] summary { margin-bottom: 16px; }
        @media (min-width: 900px) {
          .project-spread {
            grid-template-columns: 54% 1fr;
            column-gap: 7%;
          }
          .project-photos { grid-area: 1 / 1; }
          .project-notes {
            grid-area: 1 / 2;
            position: sticky;
            top: 112px;
            margin-top: clamp(12px, 2vw, 40px);
            max-width: 32rem;
            font-size: 15px;
          }
          .project-notes:has(details[open]) {
            max-height: calc(100dvh - 144px);
            overflow-y: auto;
            padding-right: 12px;
          }
        }
        @media (max-width: 899px) {
          .project-title { margin-bottom: 22px; }
          .project-notes { font-size: 13px; }
        }
      `}</style>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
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
    title: `${project.name} ${project.place}`,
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
  const alt = `${project.name} ${project.place}`;
  const press = pressFor(project.slug);

  const details = [
    { label: "Client", value: project.client },
    { label: "Type", value: project.type },
    { label: "Location", value: project.location },
    { label: "Date", value: project.date },
    { label: "Floor Area", value: project.area },
    { label: "Photo", value: project.photo },
  ].filter((detail) => detail.value);

  const gallery = [{ images: [project.cover] }, ...project.sections];

  return (
    <main className="project-view flex-1 pt-3 text-[14px] font-normal md:pt-5">
      <ProjectSections key={slug} slug={slug} sections={gallery} alt={alt} />
      <details className="group">
        <summary className="flex w-fit cursor-pointer items-center gap-2 py-2 text-neutral-600">
          <Lang en="Info" ko="프로젝트 정보" />
          <span aria-hidden className="group-open:hidden">+</span>
          <span aria-hidden className="hidden group-open:inline">−</span>
        </summary>
        <div className="grid items-start gap-8 py-8 md:grid-cols-[1fr_2fr]">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
            {details.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="text-neutral-500">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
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
        </div>
      </details>
      <nav aria-label="Projects" className="mt-16 grid grid-cols-[1fr_auto_1fr] items-center gap-4 pb-12 text-[13px] md:mt-24 md:text-[14px]">
        <Link className="truncate" href={`/projects/${prev.slug}`}>← {prev.name} {prev.place}</Link>
        <Link href="/projects">Projects</Link>
        <Link className="truncate text-right" href={`/projects/${next.slug}`}>{next.name} {next.place} →</Link>
      </nav>
      <style>{`
        body:has(.project-view) .site-header > .wrap, .project-view {
          width: 100%;
          max-width: 1920px;
          margin-inline: auto;
          padding-inline: clamp(20px, 4vw, 80px);
        }
      `}</style>
    </main>
  );
}

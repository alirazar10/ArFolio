import Image from "next/image";
import Link from "next/link";
import {
  CASE_STUDIES,
  GITHUB_PROJECTS,
  OTHER_PROJECTS,
  type CaseStudy,
} from "@/content";

function CaseStudyCard({ project }: { project: CaseStudy }): React.ReactElement {
  const { featured } = project;
  return (
    <article
      className={`group relative ${
        featured ? "grid items-center gap-8 md:col-span-2 lg:col-span-3 lg:grid-cols-[1.6fr_1fr] lg:gap-12" : ""
      }`}
    >
      <div className="overflow-hidden rounded-xl border border-line">
        <Image
          src={project.image}
          alt={project.image_alt}
          width={1440}
          height={900}
          sizes={
            featured
              ? "(min-width: 992px) 660px, 100vw"
              : "(min-width: 992px) 350px, (min-width: 768px) 50vw, 100vw"
          }
          className="w-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className={featured ? "" : "mt-6"}>
        <h3
          className={`flex flex-wrap items-baseline gap-x-3 font-semibold tracking-tight ${
            featured ? "text-3xl lg:text-4xl" : "text-2xl"
          }`}
        >
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 group-hover:text-action"
          >
            {project.title}
          </Link>
          {project.native_title && (
            <span lang="fa-AF" dir="rtl" className="text-[0.75em] font-normal text-muted">
              {project.native_title}
            </span>
          )}
        </h3>
        <p className="mt-3">{project.description}</p>
        <p className="mt-3 text-base text-muted">{project.technologies.join(", ")}</p>
        <p className="mt-4 font-semibold text-action" aria-hidden>
          Read the case study
        </p>
      </div>
    </article>
  );
}

export default function Works(): React.ReactElement {
  return (
    <>
      <h2 className="section-title">Work</h2>
      <div className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        {CASE_STUDIES.map((project) => (
          <CaseStudyCard key={project.slug} project={project} />
        ))}
      </div>

      <h3 className="mt-24 text-2xl font-semibold tracking-tight">Smaller and earlier projects</h3>
      <ul className="mt-6 border-t border-line">
        {OTHER_PROJECTS.map((project) => (
          <li
            key={project.title}
            className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[7rem_15rem_1fr]"
          >
            <span className="text-muted tabular-nums">{project.date}</span>
            <span className="font-semibold">{project.title}</span>
            <span>
              {project.description}
              {project.technologies.length > 0 && (
                <span className="block text-base text-muted">
                  {project.technologies.join(", ")}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <span className="text-muted">Also on GitHub: </span>
        {GITHUB_PROJECTS.map((project, index) => (
          <span key={project.title}>
            {index > 0 && ", "}
            <a href={project.github_link ?? undefined} className="text-link">
              {project.title}
            </a>
          </span>
        ))}
      </p>
    </>
  );
}

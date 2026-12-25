import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES, GITHUB_PROJECTS, OTHER_PROJECTS, type CaseStudy } from "@/content";
import { groundOf } from "@/utils/weave";
import WovenPanel from "../libs/wovenPanel";

function CaseStudyCard({ project }: { project: CaseStudy }): React.ReactElement {
  const { featured } = project;
  return (
    <article
      className={`ground-${groundOf(project.slug)} corded group relative flex flex-col ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* A 3:2 panel leaves a 16:10 opening in its frame, give or take a knot, so the
          whole screenshot can fill it. */}
      <WovenPanel slug={project.slug} className="aspect-[3/2]">
        <Image
          src={project.image}
          alt={project.image_alt}
          width={1440}
          height={900}
          sizes={
            featured
              ? "(min-width: 768px) 50vw, 100vw"
              : "(min-width: 992px) 25vw, (min-width: 768px) 50vw, 100vw"
          }
          className="size-full object-cover object-top in-data-framed:object-fill"
        />
      </WovenPanel>
      <div className="grow p-5 pb-8 sm:p-7">
        <h3
          className={`flex flex-wrap items-baseline gap-x-4 leading-none ${
            featured ? "text-5xl lg:text-7xl" : "text-4xl"
          }`}
        >
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 group-hover:text-action"
          >
            {project.title}
          </Link>
          {project.native_title && (
            <span lang="fa-AF" dir="rtl" className="text-[0.7em] text-action">
              {project.native_title}
            </span>
          )}
        </h3>
        <p className={`mt-4 max-w-[38rem] ${featured ? "text-lg" : ""}`}>{project.description}</p>
        <p className="mt-3 text-base text-muted">{project.technologies.join(", ")}</p>
        <p className="text-link mt-4 inline-block font-semibold" aria-hidden>
          Read the case study
        </p>
      </div>
    </article>
  );
}

export default function Works(): React.ReactElement {
  return (
    <>
      <div className="shell pb-10 pt-14 lg:pt-20">
        <h2 className="section-title">Work</h2>
        <p className="mt-5 max-w-xl text-xl text-ink">
          Every project has its own pattern. Open one to see what I built and why.
        </p>
      </div>
      <div className="px-[12px] md:px-[56px]">
        <div className="grid gap-(--cord-width) bg-[#5f0c1b] pt-(--cord-width) md:grid-cols-2 lg:grid-cols-4">
          {CASE_STUDIES.map((project) => (
            <CaseStudyCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="cord" aria-hidden />
      </div>

      <div className="shell pb-20 pt-16 lg:pb-24">
        <h3 className="text-3xl">Smaller and earlier projects</h3>
        <ul className="mt-6">
          {OTHER_PROJECTS.map((project) => (
            <li
              key={project.title}
              className="grid gap-x-8 gap-y-1 threaded pb-5 pt-7 md:grid-cols-[7rem_15rem_1fr]"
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
        <div className="thread" aria-hidden />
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
      </div>
    </>
  );
}

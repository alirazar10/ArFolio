import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BillSplitter from "@/components/libs/billSplitter";
import Screenshot from "@/components/libs/screenshot";
import Teeth from "@/components/libs/teeth";
import WovenPanel from "@/components/libs/wovenPanel";
import { CASE_STUDIES, CONTACT_EMAIL } from "@/content";
import { groundOf } from "@/utils/weave";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = CASE_STUDIES.find((item) => item.slug === slug);
  if (!project) return {};
  const { title, description } = project;
  const url = `/work/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = CASE_STUDIES.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = CASE_STUDIES[index];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <article className={`ground-${groundOf(project.slug)}`}>
      <header className="shell grid items-center gap-x-14 gap-y-7 pb-10 pt-8 lg:grid-cols-[1.25fr_1fr] lg:pb-20 lg:pt-14">
        <div className="min-w-0">
          <Link href="/#work" className="text-link">
            All work
          </Link>
          <h1 className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[clamp(2.75rem,1.5rem+5.2vw,7rem)] leading-[0.9]">
            {project.title}
            {project.native_title && (
              <span lang="fa-AF" dir="rtl" className="text-[0.65em] text-action">
                {project.native_title}
              </span>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl">{project.description}</p>
        </div>
        <WovenPanel slug={project.slug} className="aspect-[4/3] w-44 sm:w-72 lg:w-full" />
      </header>

      <div className="shell">
        <Screenshot
          src={project.image}
          alt={project.image_alt}
          width={1440}
          height={900}
          preload
          sizes="(min-width: 1312px) 1120px, 100vw"
          className="border-4 border-saffron"
        />
        {project.image_caption && (
          <p className="mt-3 text-base text-muted">{project.image_caption}</p>
        )}

        <div className="grid gap-12 py-16 lg:grid-cols-[16rem_1fr] lg:gap-20 lg:py-24">
          <dl className="space-y-6 self-start lg:sticky lg:top-24">
            <div>
              <dt className="text-sm text-muted">Role</dt>
              <dd className="font-semibold">{project.role}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">When</dt>
              <dd className="font-semibold">{project.date}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Built with</dt>
              <dd className="font-semibold">{project.technologies.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Links</dt>
              <dd className="flex flex-col items-start gap-1 font-semibold">
                {project.website_link && (
                  <a className="text-link" href={project.website_link}>
                    Visit {project.title}
                  </a>
                )}
                {project.github_link && (
                  <a className="text-link" href={project.github_link}>
                    Source code
                  </a>
                )}
              </dd>
            </div>
          </dl>

          <div className="min-w-0 max-w-[42rem] space-y-14">
            {project.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-3xl leading-[1.05] md:text-4xl">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-lg">
                    {paragraph}
                  </p>
                ))}
                {section.demo === "bill-splitter" && (
                  <div className="mt-8">
                    <BillSplitter />
                  </div>
                )}
                {section.image && (
                  <figure className="mt-8">
                    <Screenshot
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      sizes="(min-width: 736px) 672px, 100vw"
                      className={`border-4 border-line ${
                        section.image.height > section.image.width ? "max-w-xs" : ""
                      }`}
                    />
                    <figcaption className="mt-3 text-base text-muted">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
            <section className="border-4 border-saffron bg-surface p-6 sm:p-8">
              <h2 className="text-3xl leading-tight">Working on something like this?</h2>
              <p className="mt-3 text-lg">
                Tell me about it at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link break-words">
                  {CONTACT_EMAIL}
                </a>
                , or use the{" "}
                <Link href="/#contact" className="text-link">
                  contact form
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </div>

      <nav aria-label="Next project" className={`ground-${groundOf(next.slug)}`}>
        <Teeth above={groundOf(project.slug)} below={groundOf(next.slug)} />
        <Link href={`/work/${next.slug}`} className="group shell block pb-16 pt-8">
          <span className="text-muted">Next project</span>
          <span className="mt-1 block font-display text-5xl leading-none sm:text-6xl group-hover:text-action md:text-8xl">
            {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}

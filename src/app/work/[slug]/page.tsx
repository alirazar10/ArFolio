import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BillSplitter from "@/components/libs/billSplitter";
import { CASE_STUDIES, CONTACT_EMAIL } from "@/content";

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
    <article>
      <header className="on-field bg-field pb-40 text-on-field md:pb-56">
        <div className="shell pt-10 lg:pt-16">
          <Link
            href="/#work"
            className="text-on-field-muted underline underline-offset-4 hover:text-on-field"
          >
            All work
          </Link>
          <h1 className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-5xl font-semibold tracking-tight md:text-7xl">
            {project.title}
            {project.native_title && (
              <span
                lang="fa-AF"
                dir="rtl"
                className="text-3xl font-normal text-pyrite md:text-5xl"
              >
                {project.native_title}
              </span>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-on-field-muted md:text-xl">
            {project.description}
          </p>
        </div>
      </header>

      <div className="shell">
        <Image
          src={project.image}
          alt={project.image_alt}
          width={1440}
          height={900}
          preload
          sizes="(min-width: 1184px) 1104px, 100vw"
          className="-mt-28 w-full rounded-xl border border-line md:-mt-40"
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
                <h2 className="text-2xl font-semibold leading-snug tracking-tight">
                  {section.heading}
                </h2>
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
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      sizes="(min-width: 736px) 672px, 100vw"
                      className={`w-full rounded-xl border border-line ${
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
            <section className="rounded-xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight">
                Working on something like this?
              </h2>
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

      <nav aria-label="Next project" className="border-t border-line bg-surface">
        <Link href={`/work/${next.slug}`} className="group shell block py-14">
          <span className="text-muted">Next project</span>
          <span className="mt-1 block font-display text-3xl font-semibold tracking-tight group-hover:text-action md:text-4xl">
            {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}

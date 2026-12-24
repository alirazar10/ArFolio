import { CASE_STUDIES, HERO } from "@/content";
import { SOCIAL_IMAGE_SIZE, socialImage } from "@/components/libs/socialImage";

export const alt = "Project by Ali Reza";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = CASE_STUDIES.find((item) => item.slug === slug);
  return socialImage(
    project?.title ?? HERO.headline,
    `${project?.role ?? HERO.title}, ${HERO.name}`,
    project?.description
  );
}

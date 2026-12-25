import { heroImage } from "@/configs/cloudinary";
import { BASE_URL, HERO, META_TAGS, SKILLS, SOCIAL_LINKS } from "@/content";
import { generateImageUrl } from "./imageCreator";

/** schema.org structured data, built from the same content as the page. */
export default function MetaTags(): React.ReactElement {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ali Reza Rezayee",
    alternateName: HERO.name,
    jobTitle: HERO.title,
    description: META_TAGS.description,
    url: BASE_URL,
    image: generateImageUrl(heroImage.imagePublicId, 1200),
    sameAs: Object.values(SOCIAL_LINKS).map(({ link }) => link),
    worksFor: [
      { "@type": "Organization", name: "FundEvolve Inc.", url: "https://fundevolve.com" },
      { "@type": "Organization", name: "BAMAA", url: "https://bamaa.org" },
      { "@type": "Organization", name: "Zorveen", url: "https://www.zorveen.com" },
    ],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Kateb University" },
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    knowsLanguage: ["fa-AF", "en", "ur", "hi", "ps"],
    knowsAbout: SKILLS.flatMap(({ items }) => items),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

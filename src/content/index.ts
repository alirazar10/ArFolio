import heroJson from "./data/hero.json";
import aboutJson from "./data/about.json";
import experienceJson from "./data/experience.json";
import projectsJson from "./data/projects.json";
import skillsJson from "./data/skills.json";
import socialLinksJson from "./data/social-links.json";
import navJson from "./data/nav.json";
import metaJson from "./data/meta.json";

export interface HeroContent {
  name: string;
  title: string;
  headline: string;
  /** One entry per paragraph. */
  intro: string[];
}

export interface SpokenLanguage {
  name: string;
  native?: string;
  level: string;
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  resumeHref: string;
  location: string;
  education: string;
  languages: SpokenLanguage[];
  /** Kinds of carpet, with their Dari names. */
  weaves: { name: string; native: string }[];
  /** Weaving tools. `pattern` is the drawing's name in `PATTERNS` (weave.ts). */
  tools: { pattern: string; name: string; native: string; use: string }[];
}

export interface NavItem {
  label: string;
  /** The id of the homepage section this links to. */
  value: string;
}

export interface SocialLink {
  label: string;
  icon: string;
  link: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  link: string | null;
  start_date: string;
  end_date: string;
  location: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface ProjectSection {
  heading: string;
  body: string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  /** An interactive demo shown under the text. */
  demo?: string;
}

export interface Project {
  /** Projects with a slug get a case study page at /work/<slug>. */
  slug: string | null;
  /** Shown large at the top of the Work section. */
  featured: boolean;
  title: string;
  native_title: string | null;
  date: string;
  role: string | null;
  description: string;
  technologies: string[];
  image: string | null;
  image_alt: string | null;
  image_caption: string | null;
  website_link: string | null;
  github_link: string | null;
  sections: ProjectSection[];
}

export type CaseStudy = Project & {
  slug: string;
  image: string;
  image_alt: string;
  role: string;
};

export interface MetaTagConfig {
  title: string;
  description: string;
  url: string;
  twitter: {
    card: string;
    site: string;
    creator: string;
    description: string;
  };
}

export const HERO: HeroContent = heroJson;
export const ABOUT: AboutContent = aboutJson;
export const EXPERIENCE: Experience[] = experienceJson;
export const PROJECTS: Project[] = projectsJson;
export const SKILLS: SkillGroup[] = skillsJson;
export const SOCIAL_LINKS: Record<string, SocialLink> = socialLinksJson;
export const MENU_ITEM: NavItem[] = navJson;
export const META_TAGS: MetaTagConfig = metaJson;

/** Always the public address, so no deployment can point search engines elsewhere. */
export const BASE_URL = META_TAGS.url;
export const CONTACT_EMAIL = "aliraza.r10@gmail.com";

const isCaseStudy = (project: Project): project is CaseStudy =>
  Boolean(project.slug && project.image && project.image_alt && project.role);

export const CASE_STUDIES: CaseStudy[] = PROJECTS.filter(isCaseStudy);
const otherProjects = PROJECTS.filter((project) => !isCaseStudy(project));
/** Listed with a description; the rest are only linked by name to GitHub. */
export const OTHER_PROJECTS = otherProjects.filter(({ github_link }) => !github_link);
export const GITHUB_PROJECTS = otherProjects.filter(({ github_link }) => github_link);

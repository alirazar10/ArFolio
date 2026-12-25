import { ABOUT, HERO, SOCIAL_LINKS } from "@/content";
import WovenHeadline from "../libs/wovenHeadline";

const words = HERO.headline.split(" ");
/** The headline ends on a sum, so its last words are ruled like a total. */
const TOTAL_WORDS = 2;

const Words = ({ from, to, total }: { from: number; to?: number; total?: boolean }) =>
  words.slice(from, to).map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span data-word data-total={total} className="inline-block">
        {word}
      </span>
    </span>
  ));

export default function HomePage(): React.ReactElement {
  return (
      <section id="home" className="ground-madder relative overflow-hidden">
        <WovenHeadline />
        <div className="shell flex flex-col justify-between gap-8 pb-12 pt-8 md:pb-14 md:pt-8 lg:min-h-[calc(100svh-7.5rem)]">
          <h1 className="text-[12.5vw] leading-[1.02] [text-wrap:wrap] md:text-[max(3rem,min(calc((100vw-12rem)/8.7),calc((100svh-25rem)/3),9.6rem))] md:leading-[0.98]">
            <Words from={0} to={-TOTAL_WORDS} />{" "}
            <span className="whitespace-nowrap">
              <Words from={-TOTAL_WORDS} total />
            </span>
          </h1>
          <div data-quiet className="relative max-w-[46rem]">
            <div className="space-y-3 text-[1.0625rem] leading-[1.5] md:text-[1.375rem] md:leading-normal">
              {HERO.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 md:mt-6">
              <a
                href="#work"
                className="bg-saffron px-6 pb-2 pt-2.5 font-display text-xl text-night hover:bg-[#ffcb5a]"
              >
                See my work
              </a>
              <span className="flex gap-x-7">
                <a href={ABOUT.resumeHref} className="text-link py-2 font-semibold">
                  Resume (PDF)
                </a>
                <a href={SOCIAL_LINKS.linkedin.link} className="text-link py-2 font-semibold">
                  LinkedIn
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>
  );
}

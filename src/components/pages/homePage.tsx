import Image from "next/image";
import Link from "next/link";
import { ABOUT, HERO } from "@/content";

export default function HomePage(): React.ReactElement {
  return (
    <section id="home" className="on-field overflow-hidden bg-field text-on-field">
      <div className="shell grid items-center gap-14 pb-20 pt-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <h1 className="text-[clamp(2.5rem,1.4rem+4.4vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
            {HERO.headline}
          </h1>
          <p className="mt-7 max-w-xl text-lg text-on-field-muted md:text-xl">
            {HERO.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#work"
              className="rounded-lg bg-pyrite px-6 py-3 font-semibold text-[#131a3a] transition-colors hover:bg-[#ffd772]"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="py-3 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              Contact me
            </a>
            <a
              href={ABOUT.resumeHref}
              className="py-3 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              Resume (PDF)
            </a>
          </div>
        </div>

        {/* YAR overlaps the empty lower corner of the FundEvolve panel. */}
        <div className="relative pb-24 sm:pb-36">
          <Link href="/work/fundevolve" className="group block">
            <Image
              src="/work/fundevolve-demo-spending.webp"
              alt="FundEvolve: $4,369.15 of spending divided into four types, with a ring chart"
              width={1484}
              height={1034}
              preload
              sizes="(min-width: 992px) 540px, 100vw"
              className="w-full rounded-xl shadow-[0_24px_60px_rgb(8_14_50/0.45)] transition-transform duration-300 group-hover:-translate-y-1"
            />
          </Link>
          <Link href="/work/yar" className="group absolute bottom-0 right-3 w-[36%] max-w-56 sm:right-6">
            <Image
              src="/work/yar-practice-question.webp"
              alt="YAR: a solved maths practice question with the working explained"
              width={720}
              height={1013}
              preload
              sizes="224px"
              className="rounded-xl shadow-[0_24px_60px_rgb(8_14_50/0.55)] transition-transform duration-300 group-hover:-translate-y-1"
            />
          </Link>
          <p className="absolute bottom-0 left-0 w-[55%] text-base text-on-field-muted">
            FundEvolve (sample data) and YAR. I lead engineering on both.
          </p>
        </div>
      </div>
    </section>
  );
}

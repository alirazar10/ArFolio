import Image from "next/image";
import { ABOUT } from "@/content";
import { heroImage } from "@/configs/cloudinary";
import { Skills } from "../libs";
import WovenPanel from "../libs/wovenPanel";
import { generateImageUrl } from "../libs/imageCreator";

export default function About(): React.ReactElement {
  return (
    <>
      <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div>
          <h2 className="section-title max-w-3xl">{ABOUT.heading}</h2>
          <div className="mt-8 max-w-[42rem] space-y-5 text-lg">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <a href={ABOUT.resumeHref} className="text-link mt-8 inline-block font-semibold">
            Resume (PDF)
          </a>
          <h3 className="mt-14 text-3xl">The tools I wove with</h3>
          <ul className="mt-6 grid max-w-[42rem] gap-8 sm:grid-cols-2">
            {ABOUT.tools.map(({ pattern, name, native, use }) => (
              <li key={pattern}>
                <WovenPanel slug={pattern} className="aspect-[4/3]" />
                <p className="mt-3 font-semibold">
                  {name}
                  <span lang="fa-AF" className="ms-2 text-muted">
                    {native}
                  </span>
                </p>
                <p className="text-base text-muted">{use}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="woven-frame max-lg:max-w-sm">
            <Image
              src={generateImageUrl(heroImage.imagePublicId, 1200)}
              width={704}
              height={792}
              sizes="(min-width: 992px) 352px, 100vw"
              alt="Ali Reza sitting at a desk in a computer lab, chin resting on one hand"
              className="aspect-[8/9] w-full object-cover object-[52%_50%]"
            />
          </div>
          <dl className="mt-6 space-y-4 text-base">
            <div>
              <dt className="text-muted">Based in</dt>
              <dd>{ABOUT.location}</dd>
            </div>
            <div>
              <dt className="text-muted">Studied</dt>
              <dd>{ABOUT.education}</dd>
            </div>
            <div>
              <dt className="text-muted">Wove</dt>
              {ABOUT.weaves.map(({ name, native }) => (
                <dd key={name}>
                  {name}
                  <span lang="fa-AF" className="ms-2 text-muted">
                    {native}
                  </span>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-muted">Speaks</dt>
              {ABOUT.languages.map((language) => (
                <dd key={language.name} className="flex justify-between gap-4">
                  <span>
                    {language.name}
                    {language.native && (
                      <span
                        lang={language.name === "Pashto" ? "ps" : "fa-AF"}
                        className="ms-2 text-muted"
                      >
                        {language.native}
                      </span>
                    )}
                  </span>
                  <span className="text-muted">{language.level}</span>
                </dd>
              ))}
            </div>
          </dl>
        </div>
      </div>
      <Skills />
    </>
  );
}

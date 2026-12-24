import type { Metadata } from "next";
import { Hero, About, Experience, Works, Contact } from "@/components/pages";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home(): React.ReactElement {
  return (
    <>
      <Hero />
      <section id="work" className="shell py-20 lg:py-28">
        <Works />
      </section>
      <section id="experience" className="border-t border-line bg-surface">
        <div className="shell py-20 lg:py-28">
          <Experience />
        </div>
      </section>
      <section id="about" className="shell py-20 lg:py-28">
        <About />
      </section>
      <section id="contact" className="on-field bg-field text-on-field">
        <div className="shell py-20 lg:py-28">
          <Contact />
        </div>
      </section>
    </>
  );
}

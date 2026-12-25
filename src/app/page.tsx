import type { Metadata } from "next";
import Teeth from "@/components/libs/teeth";
import { Hero, About, Experience, Works, Contact } from "@/components/pages";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home(): React.ReactElement {
  return (
    <>
      <Hero />
      <section id="work" className="ground-indigo">
        <Teeth above="madder" below="indigo" />
        <Works />
      </section>
      <section id="experience" className="ground-saffron">
        <Teeth above="indigo" below="saffron" />
        <div className="shell pb-20 pt-14 lg:pb-28 lg:pt-20">
          <Experience />
        </div>
      </section>
      <section id="about" className="ground-green">
        <Teeth above="saffron" below="green" />
        <div className="shell pb-20 pt-14 lg:pb-28 lg:pt-20">
          <About />
        </div>
      </section>
      <section id="contact" className="ground-madder">
        <Teeth above="green" below="madder" />
        <div className="shell pb-20 pt-14 lg:pb-28 lg:pt-20">
          <Contact />
        </div>
      </section>
    </>
  );
}

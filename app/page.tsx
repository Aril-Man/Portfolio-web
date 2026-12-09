import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import { container } from "@/components/ui";
import { LangFade } from "@/lib/i18n";

export default function Home() {
  return (
    <>
      <Navbar />
      <LangFade>
        <main className="overflow-x-clip">
          <Hero />
          <About />
          <div className={container}>
            <hr className="border-line" />
          </div>
          <Skills />
          <Work />
          <Experience />
          <Process />
        </main>
        <Contact />
      </LangFade>
    </>
  );
}

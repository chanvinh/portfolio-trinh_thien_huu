import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ProjectDetail } from "@/components/ProjectDetail";
import { SelectedWorks } from "@/components/SelectedWorks";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <SelectedWorks />
        {/* On screen, details live at /works/[slug]; the PDF needs them inline. */}
        <div className="hidden print:block">
          {projects.map((p) => (
            <ProjectDetail key={p.slug} project={p} headingLevel={2} />
          ))}
        </div>
        <Gallery />
      </main>
      <Contact />
    </>
  );
}

import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import About from "@/components/About";
import Skills from "@/components/Skills";
import { projects } from "./data/projects";


export default function Home() {
  return (
    <>
      <Hero />

      <About />

      <Skills />

      <section
        id="projects"
        className="mx-auto w-full max-w-6xl px-6 py-20"
      >
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            My Work
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Featured Projects
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-600">
            Here are some of the projects I have worked on,
            demonstrating my experience with different
            technologies and development approaches.
          </p>
        </div>

        <ProjectList projects={projects} />
      </section>
    </>
  );
}

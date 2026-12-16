import ProjectList from "@/components/ProjectList";
import { projects } from "@/app/data/projects";

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-24">
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
          My Work
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Projects
        </h1>
        <p className="mt-4 leading-relaxed text-zinc-600">
          A selection of applications and projects I have built while
          developing my software skills.
        </p>
      </div>

      <ProjectList projects={projects} />
    </div>
  );
}
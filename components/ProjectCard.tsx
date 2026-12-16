import type { Project } from "@/app/data/projects";

type ProjectCardProps = Project;

export default function ProjectCard({
  title,
  description,
  technologies,
  projectUrl,
  githubUrl,
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between gap-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">

      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-zinc-900">
          {title}
        </h3>

        <p className="text-sm leading-relaxed text-zinc-600">
          {description}
        </p>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Live Demo ↗
        </a>

        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
          >
            GitHub ↗
          </a>
        )}
      </div>

    </article>
  );
}

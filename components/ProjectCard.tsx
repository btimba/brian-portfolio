interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  projectUrl: string;
}

export default function ProjectCard({ title, description, technologies, projectUrl }: ProjectCardProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-solid border-black/[.08] bg-white p-6 shadow-md transition-transform hover:scale-[1.02] dark:border-white/[.145] dark:bg-black">
        <div className="flex flex-col items-center gap-2">
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
            <div className="flex flex-wrap justify-center gap-2">
                {technologies.map((tech) => (
                    <span
                        key={tech}
                        className="rounded-md bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </div>
        <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
            View Project
        </a>
    </div>
  );
}
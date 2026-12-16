
const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    description: "Building application logic, APIs, and data management.",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "REST APIs",
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Tools I use throughout the development process.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Python",
      "SQL",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl px-6 py-24"
    >
      {/* Section heading */}
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
          My Expertise
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Skills & Technologies
        </h2>

        <p className="mt-4 leading-relaxed text-zinc-600">
          Technologies and tools I have worked with while
          learning software development and building
          practical applications.
        </p>
      </div>

      {/* Skill categories */}
      <div className="grid gap-6 md:grid-cols-3">
        {skillCategories.map((category) => (
          <article
            key={category.title}
            className="rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="mb-3 text-xl font-bold text-zinc-900">
              {category.title}
            </h3>

            <p className="mb-6 text-sm leading-relaxed text-zinc-600">
              {category.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
    
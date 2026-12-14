import ProjectList from "@/components/ProjectList";

const projects = [
  {
    title: "Book Movie Explorer",
    description: "A simple book and movie explorer app.",
    technologies: ["HTML", "JavaScript", " CSS"],
    projectUrl: "https://btimba.github.io/Book-Movie-Explorer/",
  },
  {
    title: "Sacrament Meetings",
    description: "A simple app for managing sacrament meeting schedules.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    projectUrl: "https://sacrament-meetings-bx9f.vercel.app/",
  },
  {
    title: "Portfolio Website",
    description: "A simple portfolio website.",
    technologies: ["HTML", "JavaScript", "CSS"],
    projectUrl: "https://btimba.github.io/wdd231/",
  }

];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <section className="flex flex-col items-center gap-4 sm:items-start">
          <h1 className="text-4xl font-bold text-zinc-950 dark:text-zinc-50">
            My Portfolio
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            I&apos;m a software development major at BYU Idaho online. I have gained a hands on experience in building web applications and responsive interfaces using various technologies.
            I am passionate about creating user-friendly and visually appealing websites that provide a seamless experience for users.
             Welcome to my portfolio! Here you can find some of the projects I have worked on.
          </p>
        </section>
        <section className="mt-16 w-full">
          <h2 className="mb-4 text-2xl font-bold text-zinc-950 dark:text-zinc-50">Projects</h2>
        </section>
        <ProjectList projects={projects} />
      </main>
    </div>
  );
}
        

import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[75vh] w-full max-w-6xl flex-col justify-center px-6 py-24"
    >
      {/* Introduction */}
      <div className="max-w-3xl">

        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Software Developer
        </p>

        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl">
          Hello, I&apos;m Brian Timba.
          <span className="mt-2 block text-zinc-500">
            I build digital experiences through code.
          </span>
        </h1>

        <p className="mb-8 max-w-2xl text-lg leading-relaxed text-zinc-600">
          I&apos;m a software development student passionate about
          building modern web applications, exploring new
          technologies, and creating meaningful solutions
          through technology.
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-4">

          <Link
            href="#projects"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Explore My Projects
          </Link>

          <Link
            href="/contact"
            className="transition-colors hover:text-blue-600"
            >
            Contact
          </Link>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-20 text-sm text-zinc-400">
        Scroll to explore <span aria-hidden="true">↓</span>
      </div>
    </section>
  );
}

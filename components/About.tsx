import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="border-y border-zinc-100 bg-zinc-50"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">

        {/* Section heading */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            About Me
          </h2>

           <Image
              src="/images/portrait.webp"
              alt="Portrait of Brian Timba"
              width={200}
              height={200}
              loading="eager"
              className="rounded-full"
            />

          <p className="mt-5 text-lg leading-relaxed text-zinc-600">
            Passionate about technology, continuous learning,
            and building meaningful digital experiences.
          </p>
        </div>

        {/* Biography */}
        <div className="space-y-5 text-base leading-relaxed text-zinc-600">

          <p>
            I&apos;m Brian Timba, a software development major
            at BYU-Idaho, studying online. My journey in software
            development has given me hands-on experience building
            web applications and responsive user interfaces.
          </p>

          <p>
            I enjoy exploring different technologies, solving
            programming challenges, and turning ideas into
            functional applications.
          </p>

          <p>
            I&apos;m continuously developing my skills and looking
            for opportunities to apply what I learn to real-world
            projects.
          </p>

        </div>

      </div>
    </section>
  );
}

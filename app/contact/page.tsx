
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white px-6 py-24">
      <section className="mx-auto max-w-6xl">

        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Get In Touch
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            Let&apos;s Connect
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-zinc-600">
            Have a project in mind, an opportunity to share,
            or simply want to connect? I&apos;d love to hear from you.
            Send me a message using the form below.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3">

          <div className="lg:col-span-2 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
            <h2 className="mb-8 text-2xl font-bold text-zinc-900">
              Send Me a Message
            </h2>

            <ContactForm />
          </div>

          <aside className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold text-zinc-900">
                Connect With Me
              </h2>

              <p className="mt-3 leading-relaxed text-zinc-600">
                You can also find me on these platforms.
              </p>
            </div>

            <a
              href="https://github.com/btimba"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-700 transition-colors hover:text-blue-600"
            >
              GitHub ↗
            </a>

            <a
              href="www.linkedin.com/in/brian-timba-3ba9621b8"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-700 transition-colors hover:text-blue-600"
              >
                LinkedIn ↗
              </a>

          </aside>

        </div>
      </section>
    </div>
  );
}
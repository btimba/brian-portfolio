
export default async function Footer() {
  "use cache";
  return (
    <footer className="w-full border-t border-zinc-200 bg-white px-6 py-6">

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">

        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Brian Timba.
          All rights reserved.
        </p>

        <p className="text-sm text-zinc-500">
          Built with Next.js, TypeScript and Tailwind CSS.
        </p>

      </div>

    </footer>
  );
}

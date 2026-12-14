export default async function Footer() {
    "use cache"
  return (
    <footer className="flex w-full items-center justify-center border-t border-solid border-black/[.08] bg-white px-16 py-4 dark:border-white/[.145] dark:bg-black">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        &copy; {new Date().getFullYear()} Brian Timba. All rights reserved.
      </p>
    </footer>
  );
}
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex w-full items-center justify-between border-b border-solid border-black/[.08] bg-white px-16 py-4 dark:border-white/[.145] dark:bg-black">
        <div id="header-title" className="flex items-center gap-2">Brian Timba</div>
        <nav className="flex items-center gap-4">
            <ul className="flex items-center gap-4">
                <li>
                    <Link href="/" className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
                        Home
                    </Link>
                </li>
                <li>
                    <Link href="/about" className="text-sm font-medium text-zinc-950 dark:text-zinc-50">
                        About
                    </Link>
                </li>
            </ul>
        </nav>
    </header>
  );
}
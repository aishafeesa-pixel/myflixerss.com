import Link from 'next/link';
import { Play } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0f1014] px-4 text-center">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500 text-slate-950">
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        </span>
        <span className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white">
          My<span className="text-cyan-400">Flixer</span>
        </span>
      </div>

      <h1 className="mt-8 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        The movie, series, or category you requested could not be found on MyFlixer.
      </p>

      <Link
        href="/"
        className="mt-6 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
      >
        Back to Home
      </Link>
    </main>
  );
}

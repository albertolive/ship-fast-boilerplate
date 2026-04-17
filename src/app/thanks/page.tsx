import Link from "next/link";
import { opportunity } from "@/lib/opportunity";

export default function ThanksPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-semibold sm:text-4xl">You're on the list.</h1>
      <p className="mt-4 max-w-md text-neutral-600 dark:text-neutral-400">
        {opportunity.cta.success}
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-11 items-center rounded-xl bg-[var(--accent-color)] px-5 text-sm font-medium text-white transition hover:opacity-90"
      >
        Back home
      </Link>
    </main>
  );
}

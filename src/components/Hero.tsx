import { opportunity } from "@/lib/opportunity";
import { WaitlistForm } from "./WaitlistForm";

export function Hero() {
  return (
    <section className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 pb-16 text-center sm:pt-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[400px] bg-gradient-to-b from-[var(--accent-color)]/15 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <h1 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
        {opportunity.name}
      </h1>
      <p className="mt-6 max-w-2xl text-balance text-lg text-neutral-600 sm:text-xl dark:text-neutral-300">
        {opportunity.tagline}
      </p>
      <div className="mt-10 w-full max-w-md">
        <WaitlistForm />
      </div>
    </section>
  );
}

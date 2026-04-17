import { FAQ } from "@/components/FAQ";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { ProblemSolution } from "@/components/ProblemSolution";
import { WaitlistForm } from "@/components/WaitlistForm";
import { opportunity } from "@/lib/opportunity";

export default function Page() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Features />
      <FAQ />
      <section className="mx-auto max-w-2xl px-6 pt-8 pb-24 text-center">
        <h2 className="text-2xl font-semibold">Ready when you are.</h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Be the first to try {opportunity.name}.
        </p>
        <div className="mt-8">
          <WaitlistForm />
        </div>
      </section>
    </main>
  );
}

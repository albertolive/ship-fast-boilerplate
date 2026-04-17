import { opportunity } from "@/lib/opportunity";

export function ProblemSolution() {
  return (
    <section className="mx-auto grid max-w-4xl gap-8 px-6 py-16 sm:grid-cols-2">
      <div className="rounded-2xl border border-red-200/60 bg-red-50/40 p-6 dark:border-red-900/40 dark:bg-red-950/20">
        <h2 className="text-xl font-semibold text-red-900 dark:text-red-200">
          {opportunity.problem.headline}
        </h2>
        <ul className="mt-4 space-y-2 text-neutral-700 dark:text-neutral-300">
          {opportunity.problem.points.map((point) => (
            <li key={point} className="flex gap-2">
              <span className="text-red-500" aria-hidden="true">
                ✕
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-green-200/60 bg-green-50/40 p-6 dark:border-green-900/40 dark:bg-green-950/20">
        <h2 className="text-xl font-semibold text-green-900 dark:text-green-200">
          {opportunity.solution.headline}
        </h2>
        <ul className="mt-4 space-y-2 text-neutral-700 dark:text-neutral-300">
          {opportunity.solution.points.map((point) => (
            <li key={point} className="flex gap-2">
              <span className="text-green-500" aria-hidden="true">
                ✓
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

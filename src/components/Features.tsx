import { opportunity } from "@/lib/opportunity";

export function Features() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="grid gap-6 sm:grid-cols-3">
        {opportunity.features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
          >
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              {feature.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

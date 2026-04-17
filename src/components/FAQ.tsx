import { opportunity } from "@/lib/opportunity";

export function FAQ() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold">Frequently asked</h2>
      <dl className="mt-8 space-y-6">
        {opportunity.faq.map((item) => (
          <div key={item.q} className="border-b border-neutral-200 pb-6 last:border-0 dark:border-neutral-800">
            <dt className="font-medium">{item.q}</dt>
            <dd className="mt-2 text-neutral-600 dark:text-neutral-400">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import { opportunity } from "@/lib/opportunity";
import { resolveSiteUrl } from "@/lib/site";

/**
 * Injects Schema.org JSON-LD so Google SERPs, AI Overviews, and LLM
 * crawlers (Perplexity, ChatGPT search) can understand the product.
 *
 * Includes: WebSite, Organization, SoftwareApplication/Product, FAQPage.
 */
export function StructuredData() {
  const base = resolveSiteUrl();
  const org = opportunity.organization;

  const graph: object[] = [
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      url: base,
      name: opportunity.name,
      description: opportunity.description,
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": `${base}/#organization`,
      name: org?.name || opportunity.name,
      url: org?.url || base,
      ...(org?.sameAs && org.sameAs.length > 0 ? { sameAs: org.sameAs } : {}),
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${base}/#software`,
      name: opportunity.name,
      description: opportunity.tagline,
      applicationCategory: opportunity.category || "BusinessApplication",
      operatingSystem: "Web",
      url: base,
      ...(opportunity.pricing?.offer
        ? {
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: opportunity.pricing.currency || "USD",
              availability: "https://schema.org/PreOrder",
              description: opportunity.pricing.offer,
            },
          }
        : {}),
    },
    {
      "@type": "FAQPage",
      "@id": `${base}/#faq`,
      mainEntity: opportunity.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify escapes enough for our controlled input (no user text injected)
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

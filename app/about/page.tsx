import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = constructMetadata({
  title: "About Us - Who We Are & Our Mission",
  description: "Learn about Blinzone, our mission to modernize on-demand home services, empower local businesses, and delight homeowners.",
  canonical: `${siteConfig.url}/about`,
});

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    description: siteConfig.description,
    url: `${siteConfig.url}/about`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <div className="text-center space-y-4">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Our Story
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl">
          Making Local Services Reliable, Transparent & Fast
        </h1>
        <p className="text-base text-zinc-600 max-w-2xl mx-auto leading-relaxed">
          Blinzone was created with one simple objective: to eliminate the hassle, unpredictability, and safety concerns of finding skilled service technicians.
        </p>
      </div>

      <div className="prose prose-zinc max-w-none space-y-6 text-zinc-600 text-sm leading-relaxed border-t border-zinc-200 pt-8">
        <h2 className="text-xl font-bold text-zinc-900">Our Mission</h2>
        <p>
          We bridge the gap between skilled service professionals and discerning homeowners. By digitizing quoting, booking, quality checks, and warranties, we provide peace of mind to our customers while helping small local businesses thrive.
        </p>

        <h2 className="text-xl font-bold text-zinc-900">Why Customers Trust Blinzone</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Rigorous Verification:</strong> Every technician passes identity verification, criminal background screening, and skill assessments.</li>
          <li><strong>Transparent Pricing:</strong> Clear, upfront rate cards ensure you know exactly what you are paying before the job starts.</li>
          <li><strong>Satisfaction Guarantee:</strong> If something is not right, our customer care team and 30-day warranty coverage ensure it gets resolved promptly.</li>
        </ul>
      </div>
    </div>
  );
}

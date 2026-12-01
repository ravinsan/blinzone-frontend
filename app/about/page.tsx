import Link from "next/link";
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
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <section className="border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-white">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">
          <span className="inline-flex rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm">
            Our Story
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl lg:text-5xl">
            Making Local Services Reliable, Transparent & Fast
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
            Blinzone was created with one simple objective: to eliminate the
            hassle, unpredictability, and safety concerns of finding skilled
            service technicians.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <article className="rounded-3xl bg-blue-800 p-7 text-white shadow-lg shadow-blue-950/10 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Our Mission
            </p>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Bringing homes and local professionals closer
            </h2>
            <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
              We bridge the gap between skilled service professionals and
              discerning homeowners. By digitizing quoting, booking, quality
              checks, and warranties, we provide peace of mind to our customers
              while helping small local businesses thrive.
            </p>
          </article>

          <div>
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                The Blinzone difference
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-indigo-950 sm:text-3xl">
                Why Customers Trust Blinzone
              </h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <li className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                  01
                </span>
                <h3 className="mt-3 font-bold text-zinc-900">
                  Rigorous Verification
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Every technician passes identity verification, criminal
                  background screening, and skill assessments.
                </p>
              </li>
              <li className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                  02
                </span>
                <h3 className="mt-3 font-bold text-zinc-900">
                  Transparent Pricing
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Clear, upfront rate cards ensure you know exactly what you are
                  paying before the job starts.
                </p>
              </li>
              <li className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                  03
                </span>
                <h3 className="mt-3 font-bold text-zinc-900">
                  Satisfaction Guarantee
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  If something is not right, our customer care team and 30-day
                  warranty coverage ensure it gets resolved promptly.
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-lg font-bold text-indigo-950">
              Have questions about Blinzone?
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              We&apos;re happy to help with your service questions.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Contact our team
          </Link>
        </div>
      </section>
    </div>
  );
}

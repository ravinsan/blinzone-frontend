import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import ServiceCard from "@/components/services/ServiceCard";
import RotatingServiceNames from "@/components/home/RotatingServiceNames";
import {
  getFrontendCategoryNames,
  getFrontendCategories,
  getFrontendCategoryWithServices,
} from "@/lib/frontendCategories";

export const metadata = constructMetadata({
  title: "Factory Construction, Setup & Industrial Services",
  description:
    "Find industrial partners for building a factory, setting up facilities, installing equipment, and handling ongoing factory work.",
  canonical: siteConfig.url,
});

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  const highlights = [
    {
      title: "Find the Right Project Partners",
      description:
        "Explore industrial contractors and service providers for factory construction, facility setup, installation, and maintenance.",
      icon: (
        <svg
          className="w-6 h-6 text-blue-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: "Plan Scope and Costs",
      description:
        "Share your project requirements and discuss scope, timelines, and pricing directly with prospective providers.",
      icon: (
        <svg
          className="w-6 h-6 text-blue-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: "Support Across Factory Work",
      description:
        "Find partners for new factory projects as well as equipment, facility, repair, and ongoing operational needs.",
      icon: (
        <svg
          className="w-6 h-6 text-blue-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      ),
    },
  ];

  const processSteps = [
    {
      title: "Explore Factory Work",
      description:
        "Browse industrial categories, from factory construction and setup to facility maintenance.",
      icon: (
        <svg
          aria-hidden="true"
          className="h-6 w-6 text-blue-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <circle cx="10.5" cy="10.5" r="6.5" strokeWidth={2} />
          <path
            d="m15.5 15.5 5 5"
            strokeLinecap="round"
            strokeWidth={2}
          />
        </svg>
      ),
    },
    {
      title: "Share Your Project Scope",
      description:
        "Describe your facility, required work, location, and project timeline.",
      icon: (
        <svg
          aria-hidden="true"
          className="h-6 w-6 text-blue-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            d="M8 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-2"
            strokeLinejoin="round"
            strokeWidth={2}
          />
          <path
            d="M9 3h6v4H9zM8 12h8M8 16h6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
          />
        </svg>
      ),
    },
    {
      title: "Connect with Providers",
      description:
        "Discuss technical requirements, estimates, and next steps with suitable providers.",
      icon: (
        <svg
          aria-hidden="true"
          className="h-6 w-6 text-blue-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            d="M21 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.1A8.5 8.5 0 1 1 21 11.5Z"
            strokeLinejoin="round"
            strokeWidth={2}
          />
          <path
            d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"
            strokeLinecap="round"
            strokeWidth={2.5}
          />
        </svg>
      ),
    },
    {
      title: "Plan the Work",
      description:
        "Coordinate the agreed scope, schedule, and delivery details with your selected team.",
      icon: (
        <svg
          aria-hidden="true"
          className="h-6 w-6 text-blue-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            d="M3 21h18V9l-6 4V9l-6 4V5H5v16m4-8h.01M9 17h.01m5-4h.01m0 4h.01m4-4h.01"
            strokeLinejoin="round"
            strokeWidth={2}
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-white text-[lab(11_5.92_-30.18)]">
      {/* Schema Injection for Search Engine Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,white_0%,white_46%,#eff6ff_100%)]">
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sky-100/80 blur-3xl"
        />
        <div className="relative mx-auto flex min-h-[360px] max-w-7xl flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[390px] sm:px-6 sm:py-12 lg:px-8">
          <div className="max-w-5xl space-y-3 sm:space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[lab(11_5.92_-30.18)] sm:text-xs">
              Welcome to <span className="text-[lab(61_59.09_70.31)]">Blinzone</span>
            </p>
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-indigo-950 sm:text-5xl lg:text-6xl">
              Factory projects,{" "}
              <span className="text-[lab(61_59.09_70.31)]">from build to operations.</span>
            </h1>
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="h-9 sm:h-12 lg:h-14"
                />
              }
            >
              <HomeCategoryNames />
            </Suspense>
            <p className="mx-auto max-w-3xl text-sm leading-6 text-zinc-600 sm:text-base sm:leading-7">
              From building a new factory to fitting out, maintaining, and
              operating a facility, find industrial partners for the work you need.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs font-semibold text-blue-950 sm:text-sm">
              <span className="rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 shadow-sm">
                Industrial project partners
              </span>
              <span className="rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 shadow-sm">
                Clear project scope
              </span>
              <span className="rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 shadow-sm">
                Construction to operations
              </span>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex rounded-md bg-[lab(10_7.05_-29.47)] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(37,99,235,0.22)] transition hover:bg-[lab(62_57.35_71.1)] focus-visible:outline-2 sm:text-base"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="trust-promise-heading"
        className="border-y border-blue-100 bg-blue-50/60"
      >
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 md:grid-cols-[0.8fr_2fr] md:items-center lg:px-8">
          <div>
            <h2
              id="trust-promise-heading"
              className="text-lg font-extrabold tracking-tight text-indigo-950 sm:text-xl"
            >
              Factory Projects, Coordinated
            </h2>
            <p className="mt-1 text-sm font-medium text-blue-800">
              आपका भरोसा, हमारी जिम्मेदारी
            </p>
          </div>

          <ul className="grid gap-2 sm:grid-cols-3 sm:gap-3">
            {[
              {
                english: "Work planned around your requirements",
                hindi: "आपकी ज़रूरतों के अनुसार काम की योजना",
              },
              {
                english: "Clear scope and communication",
                hindi: "काम और बातचीत में स्पष्टता",
              },
              {
                english: "Support from setup to ongoing work",
                hindi: "सेटअप से नियमित काम तक सहयोग",
              },
            ].map((promise) => (
              <li
                key={promise.english}
                className="flex items-start gap-2.5 rounded-lg bg-white/80 px-3 py-2.5 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700"
                >
                  ✓
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[lab(11_5.92_-30.18)]">
                    {promise.english}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-600">
                    {promise.hindi}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-label="Factory and industrial services by category"
        className="space-y-10 pb-8 pt-8 sm:space-y-12 sm:pb-10 sm:pt-10"
      >
        <Suspense
          fallback={
            <p className="mx-auto max-w-7xl px-4 text-sm text-zinc-500 sm:px-6 lg:px-8">
              Loading industrial services...
            </p>
          }
        >
          <HomeServiceCategoryRails />
        </Suspense>
      </section>

      <section
        aria-labelledby="popular-categories-heading"
        className="bg-blue-50/50 pb-8 pt-14 sm:pb-10 sm:pt-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[lab(61_59.09_70.31)]">
              Factory & Industrial Work
            </p>
            <h2
              id="popular-categories-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-[lab(11_5.92_-30.18)] sm:text-3xl"
            >
              Explore Factory Services by Category
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600 sm:text-base">
              Explore providers for factory construction, facility setup,
              equipment installation, and ongoing industrial work.
            </p>
          </div>

          <Suspense
            fallback={
              <p className="mt-8 text-center text-sm text-zinc-500">
                Loading factory project categories...
              </p>
            }
          >
            <HomeCategoryCards />
          </Suspense>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="border-t border-blue-100 bg-white pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[lab(11_5.92_-30.18)]">
              Why Choose Blinzone
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Find project partners for factory development and the work needed
              to keep industrial facilities operating.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-blue-100 bg-white p-8 shadow-[0_10px_35px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[lab(11_5.92_-30.18)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="working-process-heading"
        className="bg-[lab(10_7.05_-29.47)] pb-14 pt-8 sm:pb-16 sm:pt-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
              From Requirements to Project Plan
            </p>
            <h2
              id="working-process-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
            >
              A Clearer Way to Plan Factory Work
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">
              Share your requirements, connect with providers, and discuss the
              next steps for your factory project.
            </p>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                    {step.icon}
                  </span>
                  <span className="text-sm font-bold tracking-widest text-blue-700">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-[lab(11_5.92_-30.18)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-4 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 text-center sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[lab(11_5.92_-30.18)]">
            Planning a factory project?
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto leading-relaxed">
            Tell us what you are building, installing, or maintaining. Our team
            can help you discuss the right next step.
          </p>
          <div className="pt-1">
            <Link
              href="/contact"
              className="inline-flex rounded-xl bg-[lab(10_7.05_-29.47)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[lab(62_57.35_71.1)] focus-visible:outline-2"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

async function HomeCategoryNames() {
  const categoryNames = await getFrontendCategoryNames();
  return <RotatingServiceNames services={categoryNames} />;
}

async function HomeCategoryCards() {
  const categories = await getFrontendCategories();

  return (
    <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {categories.map((category) => (
        <li key={category.id}>
          <Link
            href={`/services?category=${encodeURIComponent(category.slug)}#services-top`}
            className="group relative block aspect-[1.35] overflow-hidden rounded-xl border border-white bg-gradient-to-br from-blue-100 to-indigo-200 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            {category.image && (
              <Image
                src={category.image}
                alt=""
                fill
                unoptimized
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-indigo-950/85 via-indigo-950/15 to-transparent"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-left text-white sm:p-4">
              <span>
                <span className="block text-sm font-bold sm:text-base">
                  {category.name}
                </span>
                <span className="mt-1 block text-xs text-white/80">
                  {category.serviceCount}{" "}
                  {category.serviceCount === 1 ? "service" : "services"}
                </span>
              </span>
              <svg
                aria-hidden="true"
                className="mb-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function HomeServiceCategoryRails() {
  const categories = await getFrontendCategoryWithServices();

  return (
    <>
      {categories.map((category) => (
        <section
          key={category.id}
          className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-[lab(11_5.92_-30.18)] sm:text-2xl">
                {category.name}
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                {`Explore ${category.name.toLowerCase()} providers for factory construction, facility setup, and ongoing industrial work.`}
              </p>
            </div>
            <Link
              href={`/services?category=${encodeURIComponent(category.slug)}#services-top`}
              aria-label={`See all ${category.name} services`}
              className="shrink-0 pb-1 text-sm font-semibold text-blue-700 transition hover:text-blue-900 sm:text-base"
            >
              See all
            </Link>
          </div>
          <ul
            aria-label={`${category.name} factory and industrial services`}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
          >
            {category.services.map((service) => (
              <li
                key={service.id}
                className="w-[calc(50%-8px)] shrink-0 snap-start sm:w-[calc(33.333%-10.67px)] lg:w-[calc(20%-12.8px)]"
              >
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

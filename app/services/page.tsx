import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ServiceCard from "@/components/services/ServiceCard";
import {
  getFrontendCategories,
  type FrontendCategory,
} from "@/lib/frontendCategories";
import { serviceSlug } from "@/lib/serviceCategories";

type ServicesSearchParams = {
  category?: string | string[];
  subcategory?: string | string[];
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<ServicesSearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const categorySlug = firstParam(params.category);

  if (!categorySlug) {
    return {
      title: "Factory & Industrial Services | Blinzone",
      description:
        "Explore providers for factory construction, facility setup, equipment installation, and ongoing industrial work.",
    };
  }

  const categories = await getFrontendCategories();
  const category = categories.find((item) => item.slug === categorySlug);
  if (!category) return { title: "Factory & Industrial Services | Blinzone" };

  const title = `${category.name} Factory & Industrial Services | Blinzone`;
  const description = `Explore ${category.name.toLowerCase()} providers for factory construction, facility setup, and ongoing industrial work with Blinzone.`;
  const keywords = [
    category.name,
    `${category.name} factory services`,
    "industrial projects",
    "Blinzone",
  ].join(", ");

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      images: category.image ? [category.image] : undefined,
    },
  };
}

function ServicesContent({
  categories,
  searchParams,
}: {
  categories: FrontendCategory[];
  searchParams: ServicesSearchParams;
}) {
  const categorySlug = firstParam(searchParams.category);
  const category = categories.find((item) => item.slug === categorySlug);

  if (!category) {
    return (
      <section className="mt-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-indigo-950 sm:text-2xl">
            Choose a factory work category
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            Find providers for factory construction, facility setup, and
            ongoing industrial work.
          </p>
        </div>
        {categories.length > 0 ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {categories.map((item, index) => (
              <li key={item.id}>
                <Link
                  href={`/services?category=${encodeURIComponent(item.slug)}`}
                  className="group relative block aspect-[1.25] overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-200 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {item.image && (
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      unoptimized
                      loading={index < 4 ? "eager" : "lazy"}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-indigo-950/85 via-indigo-950/15 to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:p-4">
                    <span>
                      <span className="block text-sm font-bold sm:text-base">
                        {item.name}
                      </span>
                      <span className="mt-1 block text-xs text-white/80">
                        {item.serviceCount}{" "}
                        {item.serviceCount === 1 ? "service" : "services"}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <svg
                        className="h-4 w-4"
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
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl bg-zinc-50 p-5 text-sm text-zinc-600">
            No service categories are available right now.
          </p>
        )}
      </section>
    );
  }

  const subcategorySlug = firstParam(searchParams.subcategory)?.trim();
  const selectedSubcategory = category.subcategories.find(
    (subcategory) =>
      (subcategory.slug || serviceSlug(subcategory.name)) === subcategorySlug,
  );
  if (subcategorySlug && !selectedSubcategory) {
    return (
      <div className="mt-6 rounded-xl bg-zinc-50 p-5">
        <p className="text-sm text-zinc-600">
          That subcategory is not available.
        </p>
        <Link
          href={`/services?category=${encodeURIComponent(category.slug)}`}
          className="mt-3 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          View all {category.name} factory work
        </Link>
      </div>
    );
  }

  const services = selectedSubcategory
    ? category.services.filter(
        (service) =>
          service.subcategorySlug ===
          (selectedSubcategory.slug || serviceSlug(selectedSubcategory.name)),
      )
    : category.services;

  return (
    <section className="mt-6">
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
          {category.name}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-extrabold tracking-tight text-indigo-950 sm:text-3xl">
            {category.name} factory work
          </h2>
          <Link
            href="/contact"
            className="text-sm font-semibold text-blue-700 transition hover:text-blue-900"
          >
            Need help choosing?
          </Link>
        </div>
        <p className="mt-2 text-sm text-zinc-600">
          Explore {category.name.toLowerCase()} providers for factory
          construction, facility setup, or ongoing industrial work.
        </p>
      </div>

      <nav
        aria-label="Filter services by subcategory"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href={`/services?category=${encodeURIComponent(category.slug)}`}
          aria-current={selectedSubcategory ? undefined : "page"}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
            selectedSubcategory
              ? "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              : "border-blue-600 bg-[lab(10_7.05_-29.47)] text-white"
          }`}
        >
          All
        </Link>
        {category.subcategories.map((subcategory) => {
          const slug = subcategory.slug || serviceSlug(subcategory.name);
          const isSelected = selectedSubcategory?.id === subcategory.id;

          return (
            <Link
              key={subcategory.id}
              href={`/services?category=${encodeURIComponent(category.slug)}&subcategory=${encodeURIComponent(slug)}`}
              aria-current={isSelected ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isSelected
                  ? "border-blue-600 bg-[lab(10_7.05_-29.47)] text-white"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {subcategory.name}
            </Link>
          );
        })}
      </nav>

      <p className="mt-6 text-sm text-zinc-500">
        {services.length} {services.length === 1 ? "service" : "services"}
        {selectedSubcategory ? ` in ${selectedSubcategory.name}` : ""}
      </p>
      {services.length > 0 ? (
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.id}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 rounded-xl bg-zinc-50 p-5 text-sm text-zinc-600">
          No services are available for this subcategory yet.
        </p>
      )}
    </section>
  );
}

export default function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<ServicesSearchParams>;
}) {
  return (
    <div id="services-top" className="scroll-mt-36">
      <Suspense fallback={null}>
        <RequestTimeMarker />
      </Suspense>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-zinc-600 sm:px-6 lg:px-8">
            Loading services...
          </div>
        }
      >
        <ServicesPageContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function RequestTimeMarker() {
  await connection();
  return null;
}

async function ServicesPageContent({
  searchParams,
}: {
  searchParams: Promise<ServicesSearchParams>;
}) {
  await connection();
  const [params, categories] = await Promise.all([
    searchParams,
    getFrontendCategories(),
  ]);
  const category = categories.find(
    (item) => item.slug === firstParam(params.category),
  );

  return (
    <div className="bg-gradient-to-b from-blue-50/60 via-white to-white">
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 lg:px-8">
        <nav aria-label="Factory service breadcrumb" className="mb-8 text-sm">
          <ol className="flex items-center gap-2">
            <li>
              <Link
                href="/"
                className="text-zinc-500 transition hover:text-blue-700"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-zinc-400">
              /
            </li>
            <li aria-current="page" className="font-semibold text-indigo-950">
              {category?.name ?? "Factory services"}
            </li>
          </ol>
        </nav>
        <ServicesContent categories={categories} searchParams={params} />
      </section>
    </div>
  );
}

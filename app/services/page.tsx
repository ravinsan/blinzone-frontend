import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/services/ServiceCard";
import { serviceCatalog } from "@/lib/serviceCatalog";
import { serviceSlug } from "@/lib/serviceCategories";

type ServicesSearchParams = {
  category?: string | string[];
  subcategory?: string | string[];
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function ServicesContent({
  searchParams,
}: {
  searchParams: ServicesSearchParams;
}) {
  const params = searchParams;
  const category = serviceCatalog.find(
    (item) => item.slug === firstParam(params.category),
  );

  if (!category) {
    return (
      <section className="mt-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-indigo-950 sm:text-2xl">
            Choose a category to get started
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            Browse home services and find the right help for your needs.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {serviceCatalog.map((item, index) => (
            <li key={item.slug}>
              <Link
                href={`/services?category=${item.slug}`}
                className="group relative block aspect-[1.25] overflow-hidden rounded-2xl bg-zinc-200 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Image
                  src={item.services[0].image}
                  alt=""
                  fill
                  loading={index < 4 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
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
                      {item.services.length} services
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
      </section>
    );
  }

  const subcategorySlug = firstParam(params.subcategory)?.trim();
  const selectedSubcategory = category.subcategories.find(
    (subcategory) => serviceSlug(subcategory) === subcategorySlug,
  );
  if (subcategorySlug && !selectedSubcategory) {
    return (
      <div className="mt-6 rounded-xl bg-zinc-50 p-5">
        <p className="text-sm text-zinc-600">
          That subcategory is not available.
        </p>
        <Link
          href={`/services?category=${category.slug}`}
          className="mt-3 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          View all {category.name} services
        </Link>
      </div>
    );
  }

  const services = selectedSubcategory
    ? category.services.filter(
        (service) => service.subcategory === selectedSubcategory,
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
            {category.name} services
          </h2>
          <Link
            href="/contact"
            className="text-sm font-semibold text-blue-700 transition hover:text-blue-900"
          >
            Need help choosing?
          </Link>
        </div>
        <p className="mt-2 text-sm text-zinc-600">
          Browse services or filter by the type of help you need.
        </p>
      </div>

      <nav
        aria-label="Filter services by subcategory"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href={`/services?category=${category.slug}`}
          aria-current={selectedSubcategory ? undefined : "page"}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
            selectedSubcategory
              ? "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              : "border-blue-600 bg-blue-600 text-white"
          }`}
        >
          All
        </Link>
        {category.subcategories.map((subcategory) => {
          const isSelected = selectedSubcategory === subcategory;

          return (
            <Link
              key={subcategory}
              href={`/services?category=${category.slug}&subcategory=${serviceSlug(subcategory)}`}
              aria-current={isSelected ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isSelected
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {subcategory}
            </Link>
          );
        })}
      </nav>

      <p className="mt-6 text-sm text-zinc-500">
        {services.length} {services.length === 1 ? "service" : "services"}
        {selectedSubcategory ? ` in ${selectedSubcategory}` : ""}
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
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-zinc-600 sm:px-6 lg:px-8">
          Loading services...
        </div>
      }
    >
      <ServicesPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ServicesPageContent({
  searchParams,
}: {
  searchParams: Promise<ServicesSearchParams>;
}) {
  const params = await searchParams;
  const category = serviceCatalog.find(
    (item) => item.slug === firstParam(params.category),
  );

  return (
    <div className="bg-gradient-to-b from-blue-50/60 via-white to-white">
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm">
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
              {category?.name ?? "Services"}
            </li>
          </ol>
        </nav>
        <ServicesContent searchParams={params} />
      </section>
    </div>
  );
}

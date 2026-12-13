import { Suspense } from "react";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceSearchInput from "@/components/services/ServiceSearchInput";
import {
  getFrontendCategories,
  getFrontendServiceNames,
  searchFrontendServices,
} from "@/lib/frontendCategories";

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = rawQuery?.trim() ?? "";
  const [results, categories] = await Promise.all([
    query ? searchFrontendServices(query) : Promise.resolve([]),
    getFrontendCategories(),
  ]);
  const serviceNames = getFrontendServiceNames(categories);

  return (
    <>
      <form action="/search" role="search" className="mt-6 flex gap-2">
        <ServiceSearchInput
          key={query}
          id="search-page-service-search"
          initialValue={query}
          serviceNames={serviceNames}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <button
          type="submit"
          className="rounded-lg bg-[lab(10_7.05_-29.47)] px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {query ? (
        <section aria-live="polite" className="mt-10">
          <p className="text-sm text-zinc-600">
            {results.length} {results.length === 1 ? "result" : "results"}{" "}
            found for{" "}
            <span className="font-semibold text-[lab(11_5.92_-30.18)]">
              &ldquo;{query}&rdquo;
            </span>
          </p>
          {results.length > 0 ? (
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
              {results.map((service) => (
                <li key={service.id}>
                  <ServiceCard service={service} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl bg-zinc-50 p-5 text-sm text-zinc-600">
              No industrial services found. Try another project or service term.
            </p>
          )}
        </section>
      ) : (
        <p className="mt-8 text-sm text-zinc-600">
          Search for factory construction, setup, equipment, or facility work.
        </p>
      )}
    </>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <section
      aria-labelledby="search-heading"
      className="mx-auto min-h-[60vh] w-full max-w-5xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
          Blinzone
        </p>
        <h1
          id="search-heading"
          className="mt-3 text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl"
        >
          Search factory and industrial work
        </h1>
        <Suspense
          fallback={
            <p className="mt-8 text-sm text-zinc-600">
              Loading search results…
            </p>
          }
        >
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

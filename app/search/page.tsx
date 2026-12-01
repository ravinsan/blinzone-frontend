import { Suspense } from "react";
import Link from "next/link";
import { serviceCategories } from "@/lib/serviceCategories";

const searchablePages = [
  {
    title: "Blinzone Home Services",
    href: "/",
    description:
      "Find trusted local professionals for home repairs, maintenance, and on-demand services.",
    keywords: [
      "home local services repair maintenance technician",
      ...serviceCategories.flatMap(({ name, subcategories }) => [
        name,
        ...subcategories,
      ]),
    ].join(" "),
  },
  {
    title: "About Blinzone",
    href: "/about",
    description:
      "Learn about Blinzone and our commitment to reliable local services.",
    keywords: "about company team story professionals",
  },
  {
    title: "Contact Blinzone",
    href: "/contact",
    description: "Get in touch with our team for service and support inquiries.",
    keywords: "contact support help phone email",
  },
  {
    title: "Privacy Policy",
    href: "/privacy",
    description: "Read how Blinzone handles your information and privacy.",
    keywords: "privacy data information policy",
  },
  {
    title: "Terms of Service",
    href: "/terms",
    description: "Review the terms and conditions for using Blinzone.",
    keywords: "terms conditions service agreement",
  },
];

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = rawQuery?.trim() ?? "";
  const normalizedQuery = query.toLowerCase();
  const results = normalizedQuery
    ? searchablePages.filter((page) =>
        `${page.title} ${page.description} ${page.keywords}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : [];

  return (
    <>
      <form action="/search" role="search" className="mt-6 flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={query}
          required
          placeholder="Search Blinzone"
          aria-label="Search Blinzone"
          className="min-w-0 flex-1 rounded-lg border border-zinc-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {query ? (
        <section aria-live="polite" className="mt-10">
          <p className="text-sm text-zinc-600">
            {results.length} {results.length === 1 ? "result" : "results"} for{" "}
            <span className="font-semibold text-zinc-900">
              &ldquo;{query}&rdquo;
            </span>
          </p>
          {results.length > 0 ? (
            <ul className="mt-4 divide-y divide-zinc-200">
              {results.map((result) => (
                <li key={result.href} className="py-5">
                  <Link
                    href={result.href}
                    className="text-lg font-bold text-blue-700 hover:text-blue-900"
                  >
                    {result.title}
                  </Link>
                  <p className="mt-1 text-sm leading-6 text-zinc-600">
                    {result.description}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl bg-zinc-50 p-5 text-sm text-zinc-600">
              No matching pages found. Try searching for services, repairs,
              contact, or privacy.
            </p>
          )}
        </section>
      ) : (
        <p className="mt-8 text-sm text-zinc-600">
          Enter a search term to find pages and information on Blinzone.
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
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
          Blinzone
        </p>
        <h1
          id="search-heading"
          className="mt-3 text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl"
        >
          Search
        </h1>
        <Suspense
          fallback={
            <p className="mt-8 text-sm text-zinc-600">Loading search results…</p>
          }
        >
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

import { Suspense } from "react";
import Link from "next/link";
import CategoryNavigation, {
  type CategoryNavigationItem,
} from "@/components/layout/CategoryNavigation";
import ServiceSearchInput from "@/components/services/ServiceSearchInput";
import {
  getFrontendCategories,
  getFrontendServiceNames,
} from "@/lib/frontendCategories";
import { siteConfig } from "@/lib/siteConfig";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white">
      <div className="border-b border-zinc-100">
        <div className="mx-auto flex min-h-[78px] max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label={`${siteConfig.name} home`}
          >
            <svg
              aria-hidden="true"
              className="h-9 w-9 text-blue-600"
              viewBox="0 0 40 40"
              fill="none"
            >
              <path
                d="M5 8h21a8 8 0 0 1 0 16H12m-7 0h19a8 8 0 0 1 0 16H5"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[30px] font-black leading-none tracking-tight text-blue-700 sm:text-[34px]">
              Blinzone
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm sm:text-base">
            <Link
              href="/vendor-registration"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Vendor Registration
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 font-medium text-zinc-800 transition hover:text-blue-600"
            >
              <svg
                role="img"
                aria-label="India"
                className="h-4 w-6 shrink-0 rounded-[2px]"
                viewBox="0 0 24 16"
              >
                <rect width="24" height="5.33" fill="#FF9933" />
                <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
                <rect y="10.67" width="24" height="5.33" fill="#138808" />
                <circle
                  cx="12"
                  cy="8"
                  r="1.7"
                  fill="none"
                  stroke="#000080"
                  strokeWidth=".55"
                />
                <circle cx="12" cy="8" r=".45" fill="#000080" />
              </svg>
              <span>{siteConfig.contact.phone}</span>
            </a>
            <a
              href="https://wa.me/917011556425"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp at 7011556425"
              className="inline-flex items-center gap-2 font-medium text-zinc-800 transition hover:text-emerald-700"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12.04 2a9.87 9.87 0 0 0-8.48 14.93L2.2 22l5.2-1.36A9.93 9.93 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.8.82-3-.2-.31a8.13 8.13 0 1 1 6.9 3.82Zm4.46-6.1c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.2-.73-.65-1.22-1.45-1.36-1.69-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
                </svg>
              </span>
              <span>7011556425</span>
            </a>
            <div className="hidden items-center gap-3 border-l border-zinc-200 pl-5 sm:flex">
              <a
                href={siteConfig.links.facebook}
                aria-label="Facebook"
                className="font-bold text-blue-700 transition hover:text-blue-900"
              >
                f
              </a>
              <a
                href={siteConfig.links.twitter}
                aria-label="Twitter"
                className="font-bold text-sky-500 transition hover:text-sky-700"
              >
                X
              </a>
              <a
                href={siteConfig.links.linkedin}
                aria-label="LinkedIn"
                className="font-bold text-blue-700 transition hover:text-blue-900"
              >
                in
              </a>
              <a
                href={siteConfig.links.instagram}
                aria-label="Instagram"
                className="font-bold text-pink-600 transition hover:text-pink-800"
              >
                ig
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex min-h-[58px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<CategoryNavigation categories={[]} />}>
          <HeaderCategoryNavigation />
        </Suspense>

        <details className="group relative shrink-0">
          <summary
            aria-label="Open search"
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full text-zinc-600 transition hover:bg-blue-50 hover:text-blue-600 [&::-webkit-details-marker]:hidden"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="10.8" cy="10.8" r="6.8" strokeWidth="1.8" />
              <path
                d="m16 16 4.2 4.2"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </summary>
          <Suspense fallback={<HeaderSearchFormFallback />}>
            <HeaderSearchForm />
          </Suspense>
        </details>
      </div>
    </header>
  );
}

async function HeaderCategoryNavigation() {
  const categories = await getFrontendCategories();
  const navigationCategories: CategoryNavigationItem[] = categories.map(
    ({ name, slug, subcategories }) => ({
      name,
      slug,
      subcategories: subcategories.map(({ name, slug }) => ({ name, slug })),
    }),
  );

  return (
    <CategoryNavigation categories={navigationCategories} />
  );
}

function HeaderSearchFormFallback() {
  return (
    <form
      action="/search"
      role="search"
      className="absolute right-0 top-12 z-20 flex w-[min(34rem,calc(100vw-2rem))] gap-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-xl"
    >
      <input
        type="search"
        name="q"
        required
        placeholder="Search factory and industrial services"
        aria-label="Search factory and industrial services"
        className="min-w-0 flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
}

async function HeaderSearchForm() {
  const categories = await getFrontendCategories();
  const serviceNames = getFrontendServiceNames(categories);

  return (
    <form
      action="/search"
      role="search"
      className="absolute right-0 top-12 z-20 flex w-[min(34rem,calc(100vw-2rem))] gap-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-xl"
    >
      <ServiceSearchInput
        id="header-service-search"
        serviceNames={serviceNames}
        className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
}

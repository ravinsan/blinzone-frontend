"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { serviceSlug } from "@/lib/serviceCategories";
import { serviceCatalog } from "@/lib/serviceCatalog";

const startupColumns = [
  {
    title: "Business Registrations",
    links: [
      "GEM Registration",
      "Limited Liability Partnership",
      "Nidhi Company Registration",
      "One Person Company Registration",
      "Partnership Firm Registration",
      "Pest Control",
      "Private Limited Company Registration",
      "Producer Company Registration",
      "Proprietorship Registration",
      "Public Limited Company Registration",
    ],
  },
  {
    title: "Consulting",
    links: ["CFO For Startups"],
  },
  {
    title: "IPR",
    links: [
      "Copyright Registration",
      "Patent Registration",
      "Trademark Registration",
      "Trademark Renewal",
    ],
  },
  {
    title: "NGO",
    links: ["NGO Registration", "Section 8 Company Registration", "Society Registration"],
  },
];

const statutoryLinks = [
  "Annual Compliance of Limited Liability Partnership",
  "Annual Compliance of NGO",
  "Annual Compliance of Nidhi Company",
  "Annual Compliance of Private Limited Company",
  "Annual Compliance of Producer Company",
  "Annual Compliance of Proprietorship",
];

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      className="h-3 w-3"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path d="M5.22 7.22a.75.75 0 0 1 1.06 0L10 10.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.28a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2a9.87 9.87 0 0 0-8.48 14.93L2.2 22l5.2-1.36A9.93 9.93 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.8.82-3-.2-.31a8.13 8.13 0 1 1 6.9 3.82Zm4.46-6.1c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.2-.73-.65-1.22-1.45-1.36-1.69-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [isStartupOpen, setIsStartupOpen] = useState(false);
  const [openCategoryMenu, setOpenCategoryMenu] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      if (
        !event.target.closest(
          "[data-header-menu], [data-mobile-menu], [data-mobile-toggle]",
        )
      ) {
        setIsStartupOpen(false);
        setOpenCategoryMenu(null);
        setIsMobileOpen(false);
        setOpenMobileCategory(null);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsStartupOpen(false);
        setOpenCategoryMenu(null);
        setIsMobileOpen(false);
        setOpenMobileCategory(null);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full bg-white shadow-[0_1px_0_rgba(24,24,27,0.05)]">
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="mr-10 flex shrink-0 items-center">
          <span className="relative mr-2 inline-flex h-8 w-8 items-center justify-center">
            <svg aria-hidden="true" viewBox="0 0 34 34" className="h-8 w-8">
              <path d="M17 3 31 9v8c0 8.1-5.7 12.9-14 15C8.7 29.9 3 25.1 3 17V9l14-6Z" fill="#d9e7ff" />
              <path d="M17 3 31 9v8c0 8.1-5.7 12.9-14 15V3Z" fill="#edf4ff" />
              <path d="m10 11 7 2.2 7-2.2v10.6l-7 3.1-7-3.1V11Z" fill="#1657c8" />
              <path d="m17 13.2 7-2.2v10.6l-7 3.1V13.2Z" fill="#0d3f9a" />
            </svg>
          </span>
          <span className="text-[25px] font-black leading-none tracking-tight text-[#1557bb]">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden h-full items-center text-[15px] font-semibold tracking-[0.01em] text-zinc-900 lg:flex">
          {["Global"].map((item) => {
            const isOpen = openCategoryMenu === item;

            return (
              <div key={item} data-header-menu className="relative h-full">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setOpenCategoryMenu(isOpen ? null : item);
                    setIsStartupOpen(false);
                  }}
                  className="flex h-full items-center gap-1.5 px-3 text-zinc-800 transition hover:text-blue-700"
                >
                  {item}
                  <Chevron />
                </button>
                {isOpen && (
                  <div className="fixed left-1/2 top-[72px] z-40 max-h-[calc(100vh-90px)] w-[calc(100%-32px)] max-w-[1216px] -translate-x-1/2 overflow-y-auto rounded-b-xl border border-zinc-200 bg-white px-7 pb-5 pt-4 shadow-[0_12px_28px_rgba(24,24,27,0.16)]">
                    <div className="grid grid-cols-4 gap-5">
                      {startupColumns.map((column) => (
                        <div key={column.title}>
                          <h3 className="border-b-2 border-blue-400 pb-2 text-[14px] font-bold text-blue-700">
                            {column.title}
                          </h3>
                          <ul className="pt-2">
                            {column.links.map((label) => (
                              <li key={label}>
                                <Link
                                  href="/services"
                                  onClick={() => setOpenCategoryMenu(null)}
                                  className="block border-b border-zinc-100 py-2.5 text-[13px] font-normal leading-5 text-zinc-800 transition hover:bg-blue-50 hover:px-2 hover:text-blue-700"
                                >
                                  {label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3">
                      <h3 className="border-b-2 border-blue-400 pb-2 text-[14px] font-bold text-blue-700">
                        Statutory compliance
                      </h3>
                      <ul className="pt-1">
                        {statutoryLinks.map((label) => (
                          <li key={label}>
                            <Link
                              href="/services"
                              onClick={() => setOpenCategoryMenu(null)}
                              className="block w-1/4 border-b border-zinc-100 py-2.5 text-[13px] font-normal leading-5 text-zinc-800 transition hover:bg-blue-50 hover:px-2 hover:text-blue-700"
                            >
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <div data-header-menu className="relative h-full">
            <button
              type="button"
              aria-expanded={isStartupOpen}
              onClick={() => {
                setIsStartupOpen((open) => !open);
                setOpenCategoryMenu(null);
              }}
              className={`relative flex h-full items-center border px-4 text-[15px] transition ${
                isStartupOpen
                  ? "border-zinc-900 text-zinc-950"
                  : "border-transparent text-zinc-800 hover:border-zinc-200"
              }`}
            >
              Startup
            </button>

            {isStartupOpen && (
              <div className="fixed left-1/2 top-[72px] z-40 max-h-[calc(100vh-90px)] w-[calc(100%-32px)] max-w-[1216px] -translate-x-1/2 overflow-y-auto rounded-b-xl border border-zinc-200 bg-white px-7 pb-5 pt-4 shadow-[0_12px_28px_rgba(24,24,27,0.16)]">
                <div className="grid grid-cols-4 gap-5">
                  {startupColumns.map((column) => (
                    <div key={column.title} className={column.title === "Business Registrations" ? "pr-1" : ""}>
                      <h3 className="border-b-2 border-blue-400 pb-2 text-[14px] font-bold text-blue-700">
                        {column.title}
                      </h3>
                      <ul className="pt-2">
                        {column.links.map((label) => (
                          <li key={label}>
                            <Link
                              href="/services"
                              onClick={() => setIsStartupOpen(false)}
                              className="block border-b border-zinc-100 py-2.5 text-[13px] font-normal leading-5 text-zinc-800 transition hover:bg-blue-50 hover:px-2 hover:text-blue-700"
                            >
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-3">
                  <h3 className="border-b-2 border-blue-400 pb-2 text-[14px] font-bold text-blue-700">
                    Statutory compliance
                  </h3>
                  <ul className="pt-1">
                    {statutoryLinks.map((label) => (
                      <li key={label}>
                        <Link
                          href="/services"
                          onClick={() => setIsStartupOpen(false)}
                          className="block w-1/4 border-b border-zinc-100 py-2.5 text-[13px] font-normal leading-5 text-zinc-800 transition hover:bg-blue-50 hover:px-2 hover:text-blue-700"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {["Environmental", "Regulatory", "Tax"].map((item) => {
            const isOpen = openCategoryMenu === item;

            return (
              <div key={item} data-header-menu className="relative h-full">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setOpenCategoryMenu(isOpen ? null : item);
                    setIsStartupOpen(false);
                  }}
                  className="flex h-full items-center gap-1.5 px-3 text-zinc-800 transition hover:text-blue-700"
                >
                  {item}
                  <Chevron />
                </button>
                {isOpen && (
                  <div className="absolute right-0 top-[72px] z-40 w-[320px] rounded-b-lg border border-zinc-200 bg-white py-3 shadow-xl">
                    {serviceCatalog.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/services?category=${category.slug}`}
                        onClick={() => setOpenCategoryMenu(null)}
                        className="block px-5 py-2.5 text-[14px] font-semibold text-zinc-800 transition hover:bg-blue-50 hover:text-blue-700"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            aria-label="Call us"
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-600 transition hover:bg-sky-600 hover:text-white md:flex"
          >
            <PhoneIcon />
          </a>
          <a
            href="https://wa.me/917011556425"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition hover:bg-emerald-600 hover:text-white md:flex"
          >
            <WhatsAppIcon />
          </a>
          <Link
            href="/contact"
            className="hidden rounded-md bg-[#137f69] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#106d5b] sm:block"
          >
            Get Free Consultation
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMobileOpen}
            data-mobile-toggle
            onClick={() => {
              setIsMobileOpen((open) => !open);
              setOpenMobileCategory(null);
              setIsStartupOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-md text-zinc-800 hover:bg-zinc-100"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div data-mobile-menu className="border-t border-zinc-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="mx-auto flex max-w-[1500px] flex-col gap-1 text-sm font-semibold">
            <button
              type="button"
              aria-expanded={openMobileCategory === "Startup"}
              onClick={() =>
                setOpenMobileCategory((open) =>
                  open === "Startup" ? null : "Startup",
                )
              }
              className="flex items-center justify-between rounded-md px-3 py-3 hover:bg-zinc-50"
            >
              Startup <Chevron />
            </button>
            {openMobileCategory === "Startup" && (
              <div className="grid gap-4 rounded-lg bg-zinc-50 p-3 sm:grid-cols-2">
                {startupColumns.map((column) => (
                  <div key={column.title}>
                    <h3 className="mb-1 text-xs font-bold text-blue-700">{column.title}</h3>
                    {column.links.map((label) => (
                      <Link key={label} href="/services" onClick={() => setIsMobileOpen(false)} className="block py-1.5 text-xs font-normal text-zinc-700">
                        {label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
            {["Global", "Environmental", "Regulatory", "Tax"].map((item) => (
              <div key={item}>
              <button
                type="button"
                aria-expanded={openMobileCategory === item}
                onClick={() =>
                  setOpenMobileCategory((open) => (open === item ? null : item))
                }
                className="flex w-full items-center justify-between rounded-md px-3 py-3 hover:bg-zinc-50"
              >
                {item}
                <Chevron />
              </button>
              {openMobileCategory === item && (
                <div className="mx-2 mb-2 grid max-h-[60vh] grid-cols-1 gap-3 overflow-y-auto rounded-lg bg-zinc-50 p-3 sm:grid-cols-3">
                  {serviceCatalog.map((category) => (
                    <div key={category.slug} className="border-b border-zinc-200 pb-3 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                      <Link
                        href={`/services?category=${category.slug}`}
                        onClick={() => setIsMobileOpen(false)}
                        className="block pb-2 text-sm font-bold text-zinc-900"
                      >
                        {category.name}
                      </Link>
                      {category.subcategories.map((subcategory) => (
                        <div key={subcategory}>
                          <Link
                            href={`/services?category=${category.slug}&subcategory=${serviceSlug(subcategory)}`}
                            onClick={() => setIsMobileOpen(false)}
                            className="block py-1 text-xs font-semibold text-blue-700"
                          >
                            {subcategory}
                          </Link>
                          {category.services
                            .filter((service) => service.subcategory === subcategory)
                            .map((service) => (
                              <Link
                                key={service.id}
                                href={`/services/${service.id}`}
                                onClick={() => setIsMobileOpen(false)}
                                className="block py-1 pl-2 text-xs text-zinc-600"
                              >
                                {service.name}
                              </Link>
                            ))}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
              </div>
            ))}
            <Link href="/contact" onClick={() => setIsMobileOpen(false)} className="mt-2 rounded-md bg-[#137f69] px-4 py-3 text-center text-sm font-bold text-white sm:hidden">
              Get Free Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

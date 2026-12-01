"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { serviceCategories, serviceSlug } from "@/lib/serviceCategories";

const maximumVisibleCategories = 7;

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-3.5 w-3.5 ${className}`}
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.09 1.032l-4.25 4.5a.75.75 0 0 1-1.09 0l-4.25-4.5a.75.75 0 0 1 .02-1.052Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function CategoryNavigation() {
  const navRef = useRef<HTMLElement>(null);
  const measureRowRef = useRef<HTMLDivElement>(null);
  const categoryMeasureRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const moreMeasureRef = useRef<HTMLSpanElement>(null);
  const [visibleCount, setVisibleCount] = useState(
    Math.min(maximumVisibleCategories, serviceCategories.length),
  );
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [openMoreCategory, setOpenMoreCategory] = useState<string | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const updateVisibleCount = () => {
      const moreWidth = moreMeasureRef.current?.getBoundingClientRect().width ?? 0;
      const gap = Number.parseFloat(window.getComputedStyle(nav).columnGap) || 0;
      const maximum = Math.min(
        maximumVisibleCategories,
        serviceCategories.length,
      );
      let count = 0;
      let usedWidth = 0;

      for (let index = 0; index < maximum; index += 1) {
        const categoryWidth =
          categoryMeasureRefs.current[index]?.getBoundingClientRect().width ?? 0;
        const nextUsedWidth = usedWidth + (count > 0 ? gap : 0) + categoryWidth;
        const hasMoreCategories = index < serviceCategories.length - 1;
        const requiredWidth =
          nextUsedWidth + (hasMoreCategories ? gap + moreWidth : 0);

        if (requiredWidth > nav.clientWidth) break;

        count += 1;
        usedWidth = nextUsedWidth;
      }

      setVisibleCount(count);
    };

    const observer = new ResizeObserver(updateVisibleCount);
    observer.observe(nav);
    if (measureRowRef.current) observer.observe(measureRowRef.current);
    window.addEventListener("resize", updateVisibleCount);
    updateVisibleCount();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  useEffect(() => {
    const closeMenusOnOutsideClick = (event: PointerEvent) => {
      const target = event.target;
      if (
        !(target instanceof Element) ||
        !target.closest("[data-category-menu]")
      ) {
        setOpenCategory(null);
        setIsMoreOpen(false);
        setOpenMoreCategory(null);
      }
    };
    const closeMenusOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenCategory(null);
        setIsMoreOpen(false);
        setOpenMoreCategory(null);
      }
    };

    document.addEventListener("pointerdown", closeMenusOnOutsideClick);
    document.addEventListener("keydown", closeMenusOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeMenusOnOutsideClick);
      document.removeEventListener("keydown", closeMenusOnEscape);
    };
  }, []);

  const visibleCategories = serviceCategories.slice(0, visibleCount);
  const moreCategories = serviceCategories.slice(visibleCount);
  const closeMenus = () => {
    setOpenCategory(null);
    setIsMoreOpen(false);
    setOpenMoreCategory(null);
  };
  const subcategoryLinks = (category: (typeof serviceCategories)[number]) =>
    category.subcategories.map((subcategory) => (
      <li key={subcategory}>
        <Link
          href={`/services?category=${category.slug}&subcategory=${serviceSlug(subcategory)}`}
          onClick={closeMenus}
          className="block whitespace-nowrap px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-blue-50 hover:text-blue-700"
        >
          {subcategory}
        </Link>
      </li>
    ));

  return (
    <nav
      ref={navRef}
      aria-label="Service categories"
      className="relative flex min-w-0 flex-1 flex-wrap items-center gap-x-5 overflow-visible text-sm font-semibold text-zinc-700 sm:gap-x-8 sm:text-[15px]"
    >
      {visibleCategories.map((category, index) => {
        const menuId = `category-subcategories-${index}`;
        const isOpen = openCategory === category.name;

        return (
          <div
            key={category.name}
            data-category-menu
            className="relative shrink-0"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={menuId}
              onClick={() => {
                setOpenCategory(isOpen ? null : category.name);
                setIsMoreOpen(false);
                setOpenMoreCategory(null);
              }}
              className="flex items-center gap-1 whitespace-nowrap py-4 transition hover:text-blue-600"
            >
              {category.name}
              <Chevron className={isOpen ? "rotate-180" : ""} />
            </button>
            {isOpen && (
              <ul
                id={menuId}
                className="absolute left-0 top-full z-30 min-w-56 rounded-lg border border-zinc-200 bg-white py-2 shadow-xl"
              >
                {subcategoryLinks(category)}
              </ul>
            )}
          </div>
        );
      })}

      {moreCategories.length > 0 && (
        <div data-category-menu className="relative shrink-0">
          <button
            type="button"
            aria-expanded={isMoreOpen}
            aria-controls="more-categories-menu"
            onClick={() => {
              setIsMoreOpen(!isMoreOpen);
              setOpenCategory(null);
              setOpenMoreCategory(null);
            }}
            className="flex items-center gap-1 whitespace-nowrap py-4 transition hover:text-blue-600"
          >
            More
            <Chevron className={isMoreOpen ? "rotate-180" : ""} />
          </button>
          {isMoreOpen && (
            <ul
              id="more-categories-menu"
              className="absolute right-0 top-full z-30 w-64 rounded-lg border border-zinc-200 bg-white py-2 shadow-xl"
            >
              {moreCategories.map((category, index) => {
                const isOpen = openMoreCategory === category.name;
                const menuId = `more-category-subcategories-${index}`;

                return (
                  <li key={category.name} className="px-2">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={menuId}
                      onClick={() =>
                        setOpenMoreCategory(isOpen ? null : category.name)
                      }
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-semibold text-zinc-700 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      {category.name}
                      <Chevron className="-rotate-90" />
                    </button>
                    {isOpen && (
                      <ul
                        id={menuId}
                        className="rounded-md border-t border-zinc-100 bg-zinc-50 py-1"
                      >
                        {subcategoryLinks(category)}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      <div
        ref={measureRowRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute -left-[9999px] top-0 flex whitespace-nowrap gap-x-5 sm:gap-x-8"
      >
        {serviceCategories.map((category, index) => (
          <span
            key={category.name}
            ref={(element) => {
              categoryMeasureRefs.current[index] = element;
            }}
            className="inline-flex items-center gap-1 py-4 text-sm font-semibold sm:text-[15px]"
          >
            {category.name}
            <Chevron />
          </span>
        ))}
        <span
          ref={moreMeasureRef}
          className="inline-flex items-center gap-1 py-4 text-sm font-semibold sm:text-[15px]"
        >
          More
          <Chevron />
        </span>
      </div>
    </nav>
  );
}

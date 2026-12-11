"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type KeyboardEvent } from "react";

type ServiceSearchInputProps = {
  id: string;
  initialValue?: string;
  serviceNames: string[];
  className: string;
};

export default function ServiceSearchInput({
  id,
  initialValue = "",
  serviceNames,
  className,
}: ServiceSearchInputProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const suggestions = normalizedQuery
    ? serviceNames
        .filter((name) => name.toLocaleLowerCase().includes(normalizedQuery))
        .sort(
          (left, right) =>
            Number(!left.toLocaleLowerCase().startsWith(normalizedQuery)) -
            Number(!right.toLocaleLowerCase().startsWith(normalizedQuery)),
        )
        .slice(0, 6)
    : [];
  const isSuggestionsOpen = isOpen && suggestions.length > 0;
  const listId = `${id}-suggestions`;

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!isSuggestionsOpen) {
      if (event.key === "Escape") setIsOpen(false);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (index) => (index <= 0 ? suggestions.length : index) - 1,
      );
    } else if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      router.push(
        `/search?q=${encodeURIComponent(suggestions[activeIndex])}`,
      );
    }
  }

  return (
    <div className="relative min-w-0 flex-1">
      <input
        id={id}
        type="search"
        name="q"
        value={query}
        required
        role="combobox"
        aria-label="Search factory and industrial services"
        aria-autocomplete="list"
        aria-expanded={isSuggestionsOpen}
        aria-controls={listId}
        aria-activedescendant={
          activeIndex >= 0
            ? `${listId}-option-${activeIndex}`
            : undefined
        }
        placeholder="Search factory and industrial services"
        className={className}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(-1);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => {
          window.setTimeout(() => setIsOpen(false), 120);
        }}
        onKeyDown={handleKeyDown}
      />
      {isSuggestionsOpen && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Service suggestions"
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-80 overflow-y-auto rounded-xl border border-zinc-200 bg-white py-2 shadow-xl"
        >
          {suggestions.map((name, index) => (
            <li
              id={`${listId}-option-${index}`}
              key={name}
              role="option"
              aria-selected={activeIndex === index}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <Link
                href={`/search?q=${encodeURIComponent(name)}`}
                className={`block px-4 py-2.5 text-sm text-zinc-800 transition ${
                  activeIndex === index ? "bg-blue-50 text-blue-800" : "hover:bg-zinc-50"
                }`}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

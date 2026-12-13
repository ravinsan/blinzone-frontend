"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Error Caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full bg-red-50 px-3.5 py-1 text-xs font-semibold text-red-700">
        System Error
      </span>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-[lab(11_5.92_-30.18)] sm:text-4xl">
        Something Went Wrong
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-600">
        An unexpected error occurred while processing your request. Please try again.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={() => reset()}
          className="rounded-xl bg-[lab(10_7.05_-29.47)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-[lab(11_5.92_-30.18)] hover:bg-zinc-50"
        >
          Home
        </Link>
      </div>
    </div>
  );
}

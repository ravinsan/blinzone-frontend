import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Page Not Found (404)",
  description: "The page you are looking for does not exist or has been moved.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center bg-white">
      <span className="rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
        404 Error
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[lab(11_5.92_-30.18)] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-600">
        Sorry, we couldn&apos;t find the page you are looking for. It might have been relocated or removed.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[lab(10_7.05_-29.47)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Back to Homepage
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-[lab(11_5.92_-30.18)] transition hover:bg-zinc-50"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}

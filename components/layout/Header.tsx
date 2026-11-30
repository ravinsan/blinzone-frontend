import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-blue-600">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-extrabold shadow-sm">
            B
          </span>
          <span className="text-zinc-900">{siteConfig.name}</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-600">
          <Link href="/" className="transition hover:text-blue-600">
            Home
          </Link>
          <Link href="/about" className="transition hover:text-blue-600">
            About Us
          </Link>
          <Link href="/contact" className="transition hover:text-blue-600">
            Contact
          </Link>
          <Link href="/privacy" className="transition hover:text-blue-600">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition hover:text-blue-600">
            Terms
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </header>
  );
}

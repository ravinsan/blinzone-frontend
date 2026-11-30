import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Bio */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-black text-blue-600"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-extrabold">
                B
              </span>
              <span className="text-zinc-900">{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-zinc-600 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="mt-4 text-xs text-zinc-500 space-y-1">
              <p>Email: {siteConfig.contact.email}</p>
              <p>Phone: {siteConfig.contact.phone}</p>
              <p>Address: {siteConfig.contact.address}</p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <Link href="/" className="hover:text-blue-600 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 transition">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
              Legal & Compliance
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <Link href="/privacy" className="hover:text-blue-600 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-600 transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-6 text-center text-xs text-zinc-500">
          &copy; 2026 {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

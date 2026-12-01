import Link from "next/link";
import { serviceCatalog } from "@/lib/serviceCatalog";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  const socialLinks = [
    { name: "Facebook", label: "f", href: siteConfig.links.facebook },
    { name: "X", label: "X", href: siteConfig.links.twitter },
    { name: "Instagram", label: "ig", href: siteConfig.links.instagram },
    { name: "LinkedIn", label: "in", href: siteConfig.links.linkedin },
  ];

  return (
    <footer className="bg-blue-800 text-blue-50">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-white/15 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Here to help
            </p>
            <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Need help choosing a service?
            </h2>
            <p className="mt-1 text-sm text-blue-100">
              Talk to our team about what your home needs.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-800 shadow-md shadow-blue-950/10 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact our team
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.25fr_1fr] lg:gap-8 lg:py-12">
          <div>
            <Link
              href="/"
              aria-label={`${siteConfig.name} home`}
              className="inline-flex items-center gap-2.5"
            >
              <svg
                aria-hidden="true"
                className="h-8 w-8 text-blue-200"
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
              <span className="text-2xl font-black tracking-tight text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-blue-100">
              Find helpful local services for cleaning, repairs, maintenance,
              and more.
            </p>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Follow us
              </p>
              <ul className="mt-3 flex gap-2">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-bold text-white transition hover:border-white/50 hover:bg-white/20"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav aria-label="Footer company links">
            <h3 className="text-sm font-bold text-white">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-blue-100">
              <li>
                <Link
                  href="/"
                  className="transition hover:text-white focus-visible:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition hover:text-white focus-visible:text-white"
                >
                  All services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-white focus-visible:text-white"
                >
                  About Blinzone
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-white focus-visible:text-white"
                >
                  Contact support
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Home service categories">
            <h3 className="text-sm font-bold text-white">
              <Link
                href="/services"
                className="transition hover:underline hover:underline-offset-4 focus-visible:underline focus-visible:underline-offset-4"
              >
                Service categories
              </Link>
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-blue-100">
              {serviceCatalog.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services?category=${category.slug}`}
                    className="transition hover:text-white hover:underline hover:underline-offset-4 focus-visible:text-white focus-visible:underline focus-visible:underline-offset-4"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic">
            <h3 className="text-sm font-bold text-white">Get in touch</h3>
            <ul className="mt-4 space-y-4 text-sm text-blue-100">
              <li>
                <span className="block text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Email
                </span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-1 inline-block transition hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <span className="block text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Call us
                </span>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="mt-1 inline-block transition hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <span className="block text-xs font-semibold uppercase tracking-wider text-blue-200">
                  WhatsApp
                </span>
                <a
                  href="https://wa.me/917011556425"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block transition hover:text-white"
                >
                  7011556425
                </a>
              </li>
              <li className="leading-5 text-blue-100">
                {siteConfig.contact.address}
              </li>
            </ul>
          </address>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 py-5 text-xs text-blue-100 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {siteConfig.name}. All rights reserved.
          </p>
          <nav aria-label="Legal links" className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

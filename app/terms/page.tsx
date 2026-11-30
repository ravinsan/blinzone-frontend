import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = constructMetadata({
  title: "Terms of Service - User & Vendor Agreement",
  description: `Review the operational terms, booking rules, vendor policies, and dispute resolution guidelines of ${siteConfig.name}.`,
  canonical: "https://blinzone.com/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-zinc-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Last updated: January 1, 2026 &bull; Agreement between user and {siteConfig.name}
        </p>
      </div>

      <div className="prose prose-zinc max-w-none space-y-6 text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the {siteConfig.name} platform, mobile portals, or booking services, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use our services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">2. Marketplace & Booking Services</h2>
          <p>
            {siteConfig.name} operates an on-demand marketplace connecting consumers with verified third-party technicians, repair specialists, and service vendors. While we conduct rigorous screening, background verification, and quality audits, independent vendors remain liable for adhering to professional standards during on-site execution.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">3. Pricing, Billing & Payment</h2>
          <p>
            All prices quoted on the platform include baseline labor and inspection charges unless clearly stated otherwise. Any supplemental spare parts, refrigerant, or extensive carpentry will be itemized and approved by the customer prior to installation. Payments must be processed through our verified gateway or directly via authorized payment modes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">4. Cancellations & Rescheduling</h2>
          <p>
            Bookings can be rescheduled or cancelled without fee up to 2 hours before the scheduled appointment window. Cancellations made after a technician has arrived on-site may incur a nominal dispatch fee.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">5. Limitation of Liability</h2>
          <p>
            {siteConfig.name} provides a 30-day service satisfaction warranty on qualified repairs. In the event of an unsatisfactory repair, we will re-dispatch a technician at zero additional inspection cost. Total liability is limited to the value of the service fee paid for that specific booking.
          </p>
        </section>
      </div>
    </div>
  );
}

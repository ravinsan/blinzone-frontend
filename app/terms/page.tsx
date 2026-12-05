import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import LegalPageLayout from "@/components/legal/LegalPageLayout";

export const metadata = constructMetadata({
  title: "Terms of Service - User & Vendor Agreement",
  description: `Review the operational terms, booking rules, vendor policies, and dispute resolution guidelines of ${siteConfig.name}.`,
  canonical: "https://blinzone.com/terms",
});

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated={`January 1, 2026 · Agreement between user and ${siteConfig.name}`}
      sections={[
        { id: "acceptance", title: "Acceptance of Terms" },
        { id: "marketplace", title: "Marketplace & Booking" },
        { id: "pricing", title: "Pricing & Payment" },
        { id: "cancellations", title: "Cancellations" },
        { id: "liability", title: "Limitation of Liability" },
      ]}
    >
      <section
        id="acceptance"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          1. Acceptance of Terms
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          By accessing or using the {siteConfig.name} platform, mobile portals,
          or booking services, you agree to comply with and be bound by these
          Terms of Service. If you do not agree, please do not use our services.
        </p>
      </section>

      <section
        id="marketplace"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          2. Marketplace & Booking Services
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          {siteConfig.name} operates an on-demand marketplace connecting
          consumers with verified third-party technicians, repair specialists,
          and service vendors. While we conduct rigorous screening, background
          verification, and quality audits, independent vendors remain liable
          for adhering to professional standards during on-site execution.
        </p>
      </section>

      <section
        id="pricing"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          3. Pricing, Billing & Payment
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          All prices quoted on the platform include baseline labor and
          inspection charges unless clearly stated otherwise. Any supplemental
          spare parts, refrigerant, or extensive carpentry will be itemized and
          approved by the customer prior to installation. Payments must be
          processed through our verified gateway or directly via authorized
          payment modes.
        </p>
      </section>

      <section
        id="cancellations"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          4. Cancellations & Rescheduling
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          Bookings can be rescheduled or cancelled without fee up to 2 hours
          before the scheduled appointment window. Cancellations made after a
          technician has arrived on-site may incur a nominal dispatch fee.
        </p>
      </section>

      <section
        id="liability"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          5. Limitation of Liability
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          {siteConfig.name} provides a 30-day service satisfaction warranty on
          qualified repairs. In the event of an unsatisfactory repair, we will
          re-dispatch a technician at zero additional inspection cost. Total
          liability is limited to the value of the service fee paid for that
          specific booking.
        </p>
      </section>
    </LegalPageLayout>
  );
}

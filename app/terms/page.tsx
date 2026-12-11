import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import LegalPageLayout from "@/components/legal/LegalPageLayout";

export const metadata = constructMetadata({
  title: "Terms of Service - Industrial Projects & Providers",
  description: `Review the terms for using ${siteConfig.name} to explore factory construction, facility setup, and industrial service providers.`,
  canonical: "https://blinzone.com/terms",
});

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated={`January 1, 2026 · Agreement between user and ${siteConfig.name}`}
      sections={[
        { id: "acceptance", title: "Acceptance of Terms" },
        { id: "marketplace", title: "Project Providers" },
        { id: "pricing", title: "Project Scope & Costs" },
        { id: "cancellations", title: "Project Changes" },
        { id: "liability", title: "Provider Work & Responsibilities" },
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
          or using the platform to submit factory project enquiries or register
          as an industrial provider, you agree to these Terms of Service. If
          you do not agree, please do not use the platform.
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
          {siteConfig.name} helps businesses discover and contact independent
          providers for factory construction, facility setup, equipment
          installation, repairs, and ongoing industrial work. Providers are
          responsible for their own qualifications, workforce, permits,
          safety practices, and delivery of agreed work.
        </p>
      </section>

      <section
        id="pricing"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          3. Project Scope, Costs & Payment
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          Project scope, deliverables, materials, timelines, pricing, and
          payment arrangements should be agreed directly between the business
          and provider before work begins. Confirm any applicable platform fees
          and payment terms before proceeding.
        </p>
      </section>

      <section
        id="cancellations"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          4. Project Changes & Cancellations
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          Changes to project scope, schedule, or cancellation should be
          discussed directly with the provider and handled according to the
          written quotation or agreement for that project.
        </p>
      </section>

      <section
        id="liability"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          5. Provider Work & Responsibilities
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          The provider and business are responsible for documenting the
          project scope, acceptance criteria, warranties, and remedies in their
          agreement. Nothing in these terms removes rights or obligations that
          cannot be excluded under applicable law.
        </p>
      </section>
    </LegalPageLayout>
  );
}

import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import LegalPageLayout from "@/components/legal/LegalPageLayout";

export const metadata = constructMetadata({
  title: "Privacy Policy - Data Protection & User Privacy",
  description: `Learn how ${siteConfig.name} collects, protects, and handles your personal information with enterprise-grade security.`,
  canonical: "https://blinzone.com/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="January 1, 2026 · Effective immediately"
      sections={[
        { id: "information", title: "Information We Collect" },
        { id: "use", title: "How We Use Your Data" },
        { id: "sharing", title: "Data Sharing & Security" },
        { id: "rights", title: "Your Rights & Choices" },
      ]}
    >
      <section
        id="information"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          1. Information We Collect
        </h2>
        <div className="mt-3 space-y-4 text-sm leading-7 text-zinc-600 sm:text-base">
          <p>
            When you use {siteConfig.name}, we collect personal details you
            provide to us directly when creating an account, booking a service,
            or communicating with customer care. This includes your name, phone
            number, physical address for service fulfillment, and billing
            details.
          </p>
          <p>
            We also automatically collect diagnostic telemetry, device
            information, and browser data to safeguard account security,
            optimize service reliability, and prevent fraudulent activity.
          </p>
        </div>
      </section>

      <section
        id="use"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          2. How We Use Your Data
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-600 sm:text-base">
          <li>
            Dispatching verified technicians and vendors to your specified
            service address.
          </li>
          <li>
            Processing payments, invoicing, and handling service guarantee
            claims.
          </li>
          <li>
            Sending SMS and email order notifications, live tracking, and
            support updates.
          </li>
          <li>
            Continuous improvements to our platform matching algorithms and
            service quality.
          </li>
        </ul>
      </section>

      <section
        id="sharing"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          3. Data Sharing & Security
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          We do not sell, rent, or monetize your personal information to
          third-party advertisers. We strictly share necessary service address
          and job details with the confirmed vendor assigned to your booking.
          All customer records are encrypted both in transit and at rest using
          modern encryption standards.
        </p>
      </section>

      <section
        id="rights"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          4. Your Rights & Choices
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          You have full ownership of your personal profile. You may access,
          review, modify, or request deletion of your account and related
          booking records at any time by contacting our privacy compliance desk
          at{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="font-semibold text-blue-700 underline underline-offset-2"
          >
            {siteConfig.contact.email}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}

import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import LegalPageLayout from "@/components/legal/LegalPageLayout";

export const metadata = constructMetadata({
  title: "Privacy Policy - Factory Project & Vendor Data",
  description: `Learn how ${siteConfig.name} collects and uses contact, business, and project information for industrial service enquiries and vendor registration.`,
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
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          1. Information We Collect
        </h2>
        <div className="mt-3 space-y-4 text-sm leading-7 text-zinc-600 sm:text-base">
          <p>
            When you use {siteConfig.name}, we collect information you provide
            when submitting a factory project enquiry, registering a business,
            or contacting our team. This may include your name, phone number,
            email, business details, project requirements, and facility or
            service address.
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
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          2. How We Use Your Data
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-600 sm:text-base">
          <li>
            Responding to factory construction, facility setup, and industrial
            service enquiries.
          </li>
          <li>
            Reviewing vendor registrations and communicating about project
            requirements and potential providers.
          </li>
          <li>
            Sending relevant updates about your enquiry or registration.
          </li>
          <li>
            Continuous improvements to our platform matching algorithms and
            service quality.
          </li>
        </ul>
      </section>

      <section
        id="sharing"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          3. Data Sharing & Security
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          We do not sell your personal information to third-party advertisers.
          When needed to respond to an enquiry, relevant business or project
          details may be shared with providers involved in discussing that
          request. We take reasonable steps to protect information submitted
          through the platform.
        </p>
      </section>

      <section
        id="rights"
        className="scroll-mt-32 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm sm:p-6"
      >
        <h2 className="text-lg font-bold text-indigo-950">
          4. Your Rights & Choices
        </h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
          You may contact us to ask about, correct, or request deletion of
          personal information you have submitted, subject to applicable
          requirements. Contact our team at{" "}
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

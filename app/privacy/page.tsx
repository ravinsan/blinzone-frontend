import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = constructMetadata({
  title: "Privacy Policy - Data Protection & User Privacy",
  description: `Learn how ${siteConfig.name} collects, protects, and handles your personal information with enterprise-grade security.`,
  canonical: "https://blinzone.com/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-zinc-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Last updated: January 1, 2026 &bull; Effective immediately
        </p>
      </div>

      <div className="prose prose-zinc max-w-none space-y-6 text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">1. Information We Collect</h2>
          <p>
            When you use {siteConfig.name}, we collect personal details you provide to us directly when creating an account, booking a service, or communicating with customer care. This includes your name, phone number, physical address for service fulfillment, and billing details.
          </p>
          <p>
            We also automatically collect diagnostic telemetry, device information, and browser data to safeguard account security, optimize service reliability, and prevent fraudulent activity.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">2. How We Use Your Data</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Dispatching verified technicians and vendors to your specified service address.</li>
            <li>Processing payments, invoicing, and handling service guarantee claims.</li>
            <li>Sending SMS and email order notifications, live tracking, and support updates.</li>
            <li>Continuous improvements to our platform matching algorithms and service quality.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">3. Data Sharing & Security</h2>
          <p>
            We do not sell, rent, or monetize your personal information to third-party advertisers. We strictly share necessary service address and job details with the confirmed vendor assigned to your booking. All customer records are encrypted both in transit and at rest using modern encryption standards.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">4. Your Rights & Choices</h2>
          <p>
            You have full ownership of your personal profile. You may access, review, modify, or request deletion of your account and related booking records at any time by contacting our privacy compliance desk at{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-blue-600 underline">
              {siteConfig.contact.email}
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}

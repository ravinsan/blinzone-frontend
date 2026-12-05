import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import ConsultationForm from "@/components/services/ConsultationForm";

export const metadata = constructMetadata({
  title: "Contact Us - Customer Support & Service Inquiries",
  description: "Get in touch with Blinzone support for service bookings, feedback, partnerships, or general assistance.",
  canonical: `${siteConfig.url}/contact`,
});

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    description: `Customer service and support for ${siteConfig.name}`,
    url: `${siteConfig.url}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      address: siteConfig.contact.address,
    },
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <div className="text-center space-y-3">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Get in Touch
        </span>
        <h1 className="text-4xl font-extrabold text-zinc-900 sm:text-5xl">
          Contact Our Team
        </h1>
        <p className="text-sm text-zinc-500 max-w-lg mx-auto">
          Have a question about a service, need an estimate, or require assistance? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Info Card */}
        <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8 space-y-6">
          <h2 className="text-xl font-bold text-zinc-900">Contact Information</h2>
          <div className="space-y-4 text-sm text-zinc-600">
            <div>
              <p className="font-semibold text-zinc-900">Support Email</p>
              <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-600 hover:underline">
                {siteConfig.contact.email}
              </a>
            </div>
            <div>
              <p className="font-semibold text-zinc-900">Phone Hotline</p>
              <a href={`tel:${siteConfig.contact.phone}`} className="text-blue-600 hover:underline">
                {siteConfig.contact.phone}
              </a>
            </div>
            <div>
              <p className="font-semibold text-zinc-900">Headquarters</p>
              <p>{siteConfig.contact.address}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 border border-zinc-200/80 text-xs text-zinc-500 space-y-1">
            <p className="font-bold text-zinc-800">Support Hours:</p>
            <p>Monday – Sunday: 8:00 AM – 9:00 PM</p>
            <p>Average response time: Under 30 minutes</p>
          </div>
        </div>

        {/* Form Card */}
        <ConsultationForm />
      </div>
    </div>
  );
}

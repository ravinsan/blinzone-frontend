import { Suspense } from "react";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import ConsultationForm from "@/components/services/ConsultationForm";
import { getFrontendCategories } from "@/lib/frontendCategories";

export const metadata = constructMetadata({
  title: "Contact Blinzone - Factory Project Enquiries",
  description:
    "Contact Blinzone to discuss factory construction, facility setup, industrial service requirements, or provider partnerships.",
  canonical: `${siteConfig.url}/contact`,
});

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    description: `Factory project and industrial service enquiries for ${siteConfig.name}`,
    url: `${siteConfig.url}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}${siteConfig.logo}`,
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
        <h1 className="text-4xl font-extrabold text-[lab(11_5.92_-30.18)] sm:text-5xl">
          Discuss Your Factory Project
        </h1>
        <p className="text-sm text-zinc-500 max-w-lg mx-auto">
          Tell us what you are building, installing, or maintaining. Our team can help you discuss the next step.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Info Card */}
        <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8 space-y-6">
          <h2 className="text-xl font-bold text-[lab(11_5.92_-30.18)]">Contact Information</h2>
          <div className="space-y-4 text-sm text-zinc-600">
            <div>
              <p className="font-semibold text-[lab(11_5.92_-30.18)]">Support Email</p>
              <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-600 hover:underline">
                {siteConfig.contact.email}
              </a>
            </div>
            <div>
              <p className="font-semibold text-[lab(11_5.92_-30.18)]">Phone Hotline</p>
              <a href={`tel:${siteConfig.contact.phone}`} className="text-blue-600 hover:underline">
                {siteConfig.contact.phone}
              </a>
            </div>
            <div>
              <p className="font-semibold text-[lab(11_5.92_-30.18)]">Address</p>
              <p>{siteConfig.contact.address}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 border border-zinc-200/80 text-xs text-zinc-500 space-y-1">
            <p className="font-bold text-zinc-800">Project enquiries</p>
            <p>Share your factory or facility requirements with our team.</p>
          </div>
        </div>

        {/* Form Card */}
        <Suspense
          fallback={
            <div className="rounded-2xl border border-blue-100 bg-white p-7 text-sm text-zinc-600">
              Loading project enquiry form...
            </div>
          }
        >
          <ContactEnquiryForm />
        </Suspense>
      </div>
    </div>
  );
}

async function ContactEnquiryForm() {
  const categories = await getFrontendCategories();
  const services = categories.flatMap((category) =>
    category.services.map((service) => ({
      id: service.id,
      name: service.name,
      categoryName: category.name,
    })),
  );

  return <ConsultationForm services={services} />;
}

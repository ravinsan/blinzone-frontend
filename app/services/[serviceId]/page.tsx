import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import ConsultationForm from "@/components/services/ConsultationForm";
import ServiceCard from "@/components/services/ServiceCard";
import {
  getFrontendCategories,
  getFrontendServiceSeo,
} from "@/lib/frontendCategories";
import { serviceCatalog, type HomeService } from "@/lib/serviceCatalog";
import { serviceSlug } from "@/lib/serviceCategories";
import { siteConfig } from "@/lib/siteConfig";

type ServiceDetails = {
  category: {
    name: string;
    slug: string;
    services: HomeService[];
  };
  service: HomeService & {
    description?: string;
    subcategorySlug?: string;
  };
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}): Promise<Metadata> {
  const { serviceId } = await params;
  const staticCategory = serviceCatalog.find((item) =>
    item.services.some((service) => service.id === serviceId),
  );
  const staticService = staticCategory?.services.find(
    (service) => service.id === serviceId,
  );

  if (staticCategory && staticService) {
    return {
      title: `${staticService.name} | ${staticCategory.name} Services | Blinzone`,
      description: `Learn about ${staticService.name} from Blinzone.`,
      keywords: [
        staticService.name,
        staticCategory.name,
        staticService.subcategory,
        "local services",
        "Blinzone",
      ].join(", "),
    };
  }

  const [categories, seo] = await Promise.all([
    getFrontendCategories(),
    getFrontendServiceSeo(serviceId),
  ]);
  const category = categories.find((item) =>
    item.services.some((service) => service.slug === serviceId),
  );
  const service = category?.services.find((item) => item.slug === serviceId);

  if (!category || !service) {
    return { title: "Service Not Found | Blinzone" };
  }

  const title =
    seo?.meta_title?.trim() ||
    `${service.name} | ${category.name} Services | Blinzone`;
  const description =
    seo?.meta_description?.trim() ||
    `Find ${service.name} in ${category.name} with Blinzone. Explore service details and connect with local vendors for your needs.`;
  const keywords =
    seo?.meta_keyword?.trim() ||
    [
      service.name,
      category.name,
      service.subcategory,
      "local services",
      "Blinzone",
    ]
      .filter(Boolean)
      .join(", ");

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      images: service.image ? [service.image] : undefined,
    },
  };
}

async function findServiceDetails(
  serviceSlugOrId: string,
): Promise<ServiceDetails | null> {
  const category = serviceCatalog.find((item) =>
    item.services.some((service) => service.id === serviceSlugOrId),
  );
  const legacyService = category?.services.find(
    (item) => item.id === serviceSlugOrId,
  );

  if (category && legacyService) {
    return {
      category: {
        name: category.name,
        slug: category.slug,
        services: category.services,
      },
      service: legacyService,
    };
  }

  const categories = await getFrontendCategories();
  const apiCategory = categories.find((item) =>
    item.services.some((service) => service.slug === serviceSlugOrId),
  );
  const service = apiCategory?.services.find(
    (item) => item.slug === serviceSlugOrId,
  );

  return apiCategory && service
    ? {
        category: apiCategory,
        service,
      }
    : null;
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <ServiceMetadataRequestTimeMarker />
      </Suspense>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-zinc-600 sm:px-6 lg:px-8">
            Loading service details...
          </div>
        }
      >
        <ServiceDetailContent params={params} />
      </Suspense>
    </>
  );
}

async function ServiceMetadataRequestTimeMarker() {
  await connection();
  return null;
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  const { serviceId } = await params;
  const details = await findServiceDetails(serviceId);

  if (!details) {
    notFound();
  }

  const { category, service } = details;
  const relatedServices = category.services
    .filter((item) => item.id !== service.id)
    .slice(0, 3);
  const whatsAppUrl = `https://wa.me/917011556425?text=${encodeURIComponent(
    `Hi, I'm interested in ${service.name}.`,
  )}`;

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-zinc-500">
              <li>
                <Link href="/" className="transition hover:text-blue-700">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/services?category=${category.slug}`}
                  className="transition hover:text-blue-700"
                >
                  {category.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/services?category=${category.slug}&subcategory=${service.subcategorySlug || serviceSlug(service.subcategory)}`}
                  className="transition hover:text-blue-700"
                >
                  {service.subcategory}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-zinc-700">
                {service.name}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl lg:text-5xl">
                {service.name}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600">
                {service.description ||
                  `Need help with ${service.name.toLowerCase()}? Tell our team what you need, and we&apos;ll guide you through the next steps.`}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <p className="mt-3 text-xs text-zinc-500">
                Contact us to discuss your requirements and service details.
              </p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-200 shadow-xl shadow-blue-950/10">
              {service.image && (
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-indigo-950/55 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                  Blinzone home services
                </p>
                <p className="mt-1 text-lg font-bold sm:text-xl">
                  {service.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="consultation-section-heading"
        className="mx-auto max-w-7xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12 sm:pb-6 lg:px-8"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="lg:sticky lg:top-40">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Personal service guidance
            </p>
            <h2
              id="consultation-section-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-indigo-950 sm:text-3xl"
            >
              Let&apos;s talk about what you need
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-600 sm:text-base">
              Share your contact details and location in the consultation form.
              Our team can help answer your questions about {service.name}.
            </p>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <h3 className="font-bold text-indigo-950">
                Prefer to contact us directly?
              </h3>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="mt-3 block text-sm font-semibold text-blue-800 hover:text-blue-900"
              >
                Call {siteConfig.contact.phone}
              </a>
              <a
                href="https://wa.me/917011556425"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-emerald-800 hover:text-emerald-900"
              >
                WhatsApp 7011556425
              </a>
            </div>
          </div>

          <ConsultationForm serviceId={service.id} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Getting started
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-indigo-950 sm:text-3xl">
            A clear next step
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600 sm:text-base">
            Get in touch with your requirements. Our team can answer questions
            and help you understand what comes next.
          </p>
        </div>

        <ol className="mt-7 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Share your needs",
              description: "Tell us a little about the service you are looking for.",
            },
            {
              title: "Talk with our team",
              description: "Ask questions and get guidance about the service.",
            },
            {
              title: "Plan the next step",
              description: "Discuss the details directly with our team.",
            },
          ].map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-700 shadow-sm">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-bold text-zinc-900">{step.title}</h3>
              <p className="mt-1 text-sm leading-6 text-zinc-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {relatedServices.length > 0 && (
        <section className="border-t border-zinc-100 bg-zinc-50/70 pb-10 pt-6 sm:pb-12 sm:pt-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                  Explore more
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-indigo-950">
                  More {category.name} services
                </h2>
              </div>
              <Link
                href={`/services?category=${category.slug}`}
                className="shrink-0 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
              >
                View all
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
              {relatedServices.map((relatedService) => (
                <li key={relatedService.id}>
                  <ServiceCard service={relatedService} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

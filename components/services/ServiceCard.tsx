import Image from "next/image";
import Link from "next/link";
import type { HomeService } from "@/lib/serviceCatalog";

export default function ServiceCard({ service }: { service: HomeService }) {
  return (
    <article className="min-w-0">
      <Link
        href={`/services/${service.slug ?? service.id}`}
        aria-label={`View details for ${service.name}`}
        className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        <div className="relative aspect-[1.15] overflow-hidden rounded-xl bg-zinc-100">
          {service.image ? (
            <Image
              src={service.image}
              alt={service.name}
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-gradient-to-br from-blue-100 to-indigo-100"
            />
          )}
        </div>
        <div className="pt-3">
          {service.subcategory && (
            <p className="text-xs font-medium text-blue-700">
              {service.subcategory}
            </p>
          )}
          <h3 className="mt-1 text-sm font-bold leading-5 text-[lab(11_5.92_-30.18)] transition group-hover:text-blue-700 sm:text-base">
            {service.name}
          </h3>
        </div>
      </Link>
    </article>
  );
}

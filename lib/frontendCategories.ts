import type { HomeService } from "@/lib/serviceCatalog";
import { serviceSlug } from "@/lib/serviceCategories";
import {
  fetchFrontendApi,
  getFrontendApiBaseUrl,
} from "@/lib/frontendApiServer";

type ApiEnvelope<T> = {
  status: boolean;
  message?: string;
  data: T;
};

type ApiSeo = {
  meta_title?: string | null;
  meta_keyword?: string | null;
  meta_description?: string | null;
};

type ApiSubcategory = {
  id: number | string;
  name: string;
  slug: string;
  image?: string | null;
  description?: string | null;
};

type ApiService = {
  id: number | string;
  name: string;
  slug: string;
  image?: string | null;
  short_description?: string | null;
  description?: string | null;
  subcategory_id?: number | string | null;
  subcategory?: {
    id?: number | string;
    name: string;
    slug?: string | null;
  } | null;
};

type ApiCategory = {
  id: number | string;
  name: string;
  slug: string;
  image?: string | null;
  description?: string | null;
  services_count?: number | string;
  subcategory?: ApiSubcategory[] | null;
  services?: ApiService[] | null;
  seo?: ApiSeo | null;
};

export type FrontendService = HomeService & {
  slug: string;
  subcategorySlug: string;
  shortDescription: string;
  description: string;
};

export type FrontendCategory = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  description: string;
  serviceCount: number;
  seo: ApiSeo | null;
  subcategories: ApiSubcategory[];
  services: FrontendService[];
};

function resolveImageUrl(path?: string | null): string | null {
  const trimmedPath = path?.trim();
  if (!trimmedPath) return null;
  if (/^https?:\/\//i.test(trimmedPath)) return trimmedPath;

  const apiUrl = new URL(getFrontendApiBaseUrl());
  const apiRoot = `${apiUrl.origin}${apiUrl.pathname.replace(/\/api\/?$/, "")}`;
  const cleanPath = trimmedPath.replace(/^\/+/, "").replace(/^storage\//, "");

  return `${apiRoot}/storage/${cleanPath}`;
}

export async function getFrontendCategories(): Promise<FrontendCategory[]> {
  const response = await fetchFrontendApi("/frontend/categories");

  if (!response.ok) {
    throw new Error(
      `Could not load service categories (${response.status} ${response.statusText}).`,
    );
  }

  const payload = (await response.json()) as ApiEnvelope<ApiCategory[]>;
  if (payload.status !== true || !Array.isArray(payload.data)) {
    throw new Error(
      payload.message || "The categories API returned an invalid response.",
    );
  }

  return payload.data.map((category) => {
    const categorySubcategories = category.subcategory ?? [];
    const subcategoriesById = new Map(
      categorySubcategories.map((subcategory) => [
        String(subcategory.id),
        subcategory,
      ]),
    );
    const categoryImage = resolveImageUrl(category.image);
    const services = category.services ?? [];
    const serviceCount = Number(category.services_count ?? services.length);
    const subcategoriesBySlug = new Map(
      categorySubcategories.map((subcategory) => [
        subcategory.slug || serviceSlug(subcategory.name),
        subcategory,
      ]),
    );

    const normalizedServices = services.map((service) => {
      const relatedSubcategory =
        service.subcategory ??
        (service.subcategory_id != null
          ? subcategoriesById.get(String(service.subcategory_id))
          : undefined);
      const subcategoryName = relatedSubcategory?.name ?? "";
      const subcategorySlug =
        relatedSubcategory?.slug?.trim() ||
        (subcategoryName ? serviceSlug(subcategoryName) : "");

      if (relatedSubcategory && subcategorySlug) {
        subcategoriesBySlug.set(subcategorySlug, {
          id:
            relatedSubcategory.id ??
            `service-subcategory-${subcategorySlug}`,
          name: subcategoryName,
          slug: subcategorySlug,
        });
      }

      return {
        id: String(service.id),
        slug: service.slug,
        name: service.name,
        subcategorySlug,
        subcategory: subcategoryName,
        image: resolveImageUrl(service.image) ?? categoryImage ?? "",
        shortDescription: service.short_description ?? "",
        description: service.description ?? service.short_description ?? "",
      };
    });

    return {
      id: String(category.id),
      name: category.name,
      slug: category.slug,
      image: categoryImage,
      description: category.description ?? "",
      serviceCount: Number.isFinite(serviceCount) ? serviceCount : services.length,
      seo: category.seo ?? null,
      subcategories: Array.from(subcategoriesBySlug.values()),
      services: normalizedServices,
    };
  });
}

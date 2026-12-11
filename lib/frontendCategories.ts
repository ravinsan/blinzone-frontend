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

type ApiSearchEnvelope<T> = {
  success: boolean;
  message?: string;
  data: T;
};

export type FrontendSeoMetadata = {
  meta_title?: string | null;
  meta_keyword?: string | null;
  meta_description?: string | null;
};

type ApiSeo = FrontendSeoMetadata;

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
  seo?: ApiSeo | null;
  subcategory?: {
    id?: number | string;
    name: string;
    slug?: string | null;
  } | null;
};

type ApiSearchService = Pick<
  ApiService,
  "id" | "name" | "slug" | "image" | "subcategory"
> & {
  category?: {
    name?: string;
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

type ApiHomeService = {
  name: string;
  slug: string;
  image?: string | null;
  subcategory?: {
    name: string;
    slug?: string | null;
  } | null;
};

type ApiHomeCategory = Pick<ApiCategory, "id" | "name" | "slug" | "image"> & {
  services?: ApiHomeService[] | null;
};

type ApiCategoryName = {
  id: number | string;
  name: string;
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

export function getFrontendServiceNames(
  categories: FrontendCategory[],
): string[] {
  const namesByNormalizedValue = new Map<string, string>();

  for (const category of categories) {
    for (const service of category.services) {
      const name = service.name.trim();
      if (name) namesByNormalizedValue.set(name.toLocaleLowerCase(), name);
    }
  }

  return Array.from(namesByNormalizedValue.values());
}

export async function getFrontendCategoryNames(): Promise<string[]> {
  const response = await fetchFrontendApi("/frontend/category-name-list");

  if (!response.ok) {
    throw new Error(
      `Could not load service category names (${response.status} ${response.statusText}).`,
    );
  }

  const payload = (await response.json()) as ApiEnvelope<ApiCategoryName[]>;
  if (payload.status !== true || !Array.isArray(payload.data)) {
    throw new Error(
      payload.message ||
        "The category-name-list API returned an invalid response.",
    );
  }

  return payload.data
    .map((category) => category.name.trim())
    .filter((name) => name.length > 0);
}

function resolveImageUrl(path?: string | null): string | null {
  const trimmedPath = path?.trim();
  if (!trimmedPath) return null;
  if (/^https?:\/\//i.test(trimmedPath)) return trimmedPath;

  const apiUrl = new URL(getFrontendApiBaseUrl());
  const apiRoot = `${apiUrl.origin}${apiUrl.pathname.replace(/\/api\/?$/, "")}`;
  const cleanPath = trimmedPath.replace(/^\/+/, "").replace(/^storage\//, "");

  return `${apiRoot}/storage/${cleanPath}`;
}

export async function searchFrontendServices(
  query: string,
): Promise<HomeService[]> {
  const searchParams = new URLSearchParams({ query });
  const response = await fetchFrontendApi(
    `/frontend/search-services?${searchParams.toString()}`,
    { method: "GET" },
  );

  if (!response.ok) {
    throw new Error(
      `Could not search services (${response.status} ${response.statusText}).`,
    );
  }

  const payload = (await response.json()) as ApiSearchEnvelope<ApiSearchService[]>;
  if (payload.success !== true || !Array.isArray(payload.data)) {
    throw new Error(
      payload.message || "The search-services API returned an invalid response.",
    );
  }

  return payload.data.map((service) => ({
    id: String(service.id),
    name: service.name,
    slug: service.slug,
    subcategory: service.subcategory?.name ?? service.category?.name ?? "",
    image: resolveImageUrl(service.image) ?? "",
  }));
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

export async function getFrontendCategoryWithServices(): Promise<
  FrontendCategory[]
> {
  const [response, categories] = await Promise.all([
    fetchFrontendApi("/frontend/category-with-services"),
    getFrontendCategories(),
  ]);

  if (!response.ok) {
    throw new Error(
      `Could not load factory and industrial service categories (${response.status} ${response.statusText}).`,
    );
  }

  const payload = (await response.json()) as ApiEnvelope<ApiHomeCategory[]>;
  if (payload.status !== true || !Array.isArray(payload.data)) {
    throw new Error(
      payload.message ||
        "The category-with-services API returned an invalid response.",
    );
  }

  const servicesBySlug = new Map<string, FrontendService>();
  const categoriesBySlug = new Map<string, FrontendCategory>();
  for (const category of categories) {
    categoriesBySlug.set(category.slug, category);
    for (const service of category.services) {
      servicesBySlug.set(service.slug, service);
    }
  }

  return payload.data.map((category) => {
    const categoryImage = resolveImageUrl(category.image);
    const services = (category.services ?? []).map((service) => {
      const details = servicesBySlug.get(service.slug);
      const subcategory = service.subcategory?.name || details?.subcategory || "";

      return {
        id: details?.id ?? `${category.slug}-${service.slug}`,
        slug: service.slug,
        name: service.name,
        subcategory,
        subcategorySlug:
          service.subcategory?.slug || details?.subcategorySlug || "",
        image:
          resolveImageUrl(service.image) ?? details?.image ?? categoryImage ?? "",
        shortDescription: details?.shortDescription ?? "",
        description: details?.description ?? "",
      };
    });

    return {
      id: String(category.id),
      name: category.name,
      slug: category.slug,
      image: categoryImage,
      description: categoriesBySlug.get(category.slug)?.description ?? "",
      serviceCount: services.length,
      seo: null,
      subcategories: [],
      services,
    };
  });
}

export async function getFrontendServiceSeo(
  serviceSlug: string,
): Promise<FrontendSeoMetadata | null> {
  const response = await fetchFrontendApi(
    `/frontend/services/${encodeURIComponent(serviceSlug)}`,
  );
  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(
      `Could not load service SEO (${response.status} ${response.statusText}).`,
    );
  }

  const payload = (await response.json()) as ApiEnvelope<ApiService>;
  if (payload.status !== true || !payload.data) {
    throw new Error(
      payload.message || "The service API returned an invalid response.",
    );
  }

  return payload.data.seo ?? null;
}

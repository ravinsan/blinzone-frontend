"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type LocationOption = {
  id: number;
  name: string;
};

type ApiListResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

function getApiErrorMessage(message: string, responseStatus: number) {
  if (!message) {
    return `Vendor registration could not be submitted (HTTP ${responseStatus}).`;
  }

  try {
    const result: unknown = JSON.parse(message);
    if (typeof result === "object" && result !== null) {
      const body = result as {
        message?: unknown;
        errors?: Record<string, unknown>;
      };
      const firstError = Object.values(body.errors ?? {}).flat().find(
        (error): error is string => typeof error === "string",
      );

      if (firstError) return firstError;
      if (typeof body.message === "string") return body.message;
    }
  } catch {
    return message;
  }

  return message;
}

export default function VendorRegistrationForm() {
  const router = useRouter();
  const [states, setStates] = useState<LocationOption[]>([]);
  const [cities, setCities] = useState<LocationOption[]>([]);
  const [selectedStateId, setSelectedStateId] = useState("");
  const [selectedCityId, setSelectedCityId] = useState("");
  const [isLoadingStates, setIsLoadingStates] = useState(true);
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStates() {
      try {
        const response = await fetch("/api/frontend/states", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(
            getApiErrorMessage(await response.text(), response.status),
          );
        }

        const result =
          (await response.json()) as ApiListResponse<LocationOption[]>;
        if (result.success !== true || !Array.isArray(result.data)) {
          throw new Error(result.message || "Could not load states.");
        }

        setStates(result.data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setLocationError(
            error instanceof Error ? error.message : "Could not load states.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoadingStates(false);
      }
    }

    void loadStates();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!selectedStateId) return;

    const controller = new AbortController();

    async function loadCities() {
      setIsLoadingCities(true);
      setLocationError(null);
      try {
        const response = await fetch(
          `/api/frontend/cities/${encodeURIComponent(selectedStateId)}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(
            getApiErrorMessage(await response.text(), response.status),
          );
        }

        const result =
          (await response.json()) as ApiListResponse<LocationOption[]>;
        if (result.success !== true || !Array.isArray(result.data)) {
          throw new Error(result.message || "Could not load cities.");
        }

        setCities(result.data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setLocationError(
            error instanceof Error ? error.message : "Could not load cities.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoadingCities(false);
      }
    }

    void loadCities();
    return () => controller.abort();
  }, [selectedStateId]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const source = new FormData(event.currentTarget);
    const payload = new FormData();

    for (const [key, value] of source.entries()) {
      if (key === "logo") {
        if (value instanceof File && value.size > 0) payload.append(key, value);
      } else if (typeof value === "string") {
        payload.append(key, value.trim());
      }
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/frontend/vendor-registration", {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        const body = await response.text();
        throw new Error(getApiErrorMessage(body, response.status));
      }

      setShowSuccessDialog(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not submit your registration. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClassName =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12 sm:px-6 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl"
        />
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Industrial Partner Registration
            </span>
            <h1 className="mt-5 text-3xl font-black tracking-tight text-[lab(11_5.92_-30.18)] sm:text-5xl">
              Bring your expertise
              <span className="block text-[lab(61_59.09_70.31)]">to factory projects</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Register your industrial business to connect with companies
              planning factory construction, setup, and ongoing facility work.
            </p>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_24px_80px_rgba(30,64,175,0.12)] sm:p-8"
            >
              <div className="mb-7 flex items-start gap-4 border-b border-slate-100 pb-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <svg
                    aria-hidden="true"
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M3 21h18M5 21V7l8-4v18m6 0V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01M16 13v.01M16 16v.01M16 19v.01"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-950">
                    Vendor registration
                  </h2>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    Fields marked with <span className="text-rose-600">*</span>{" "}
                    are required.
                  </p>
                </div>
              </div>

              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <input type="hidden" name="country_id" value="76" />

                <label className="text-sm font-semibold text-slate-700">
                  Business name <span className="text-rose-600">*</span>
                  <input
                    name="business_name"
                    type="text"
                    autoComplete="organization"
                    required
                    maxLength={255}
                    placeholder="e.g. Gour City"
                    className={fieldClassName}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Owner name <span className="text-rose-600">*</span>
                  <input
                    name="owner_name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={255}
                    placeholder="Your full name"
                    className={fieldClassName}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Mobile number <span className="text-rose-600">*</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    maxLength={30}
                    placeholder="e.g. 7011556425"
                    className={fieldClassName}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Email address <span className="text-rose-600">*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={255}
                    placeholder="you@example.com"
                    className={fieldClassName}
                  />
                </label>

                <div className="sm:col-span-2">
                  <h3 className="text-base font-bold text-slate-900">
                    Business / service address
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Enter the location where your business or team operates.
                  </p>
                </div>

                <label className="text-sm font-semibold text-slate-700">
                  Address line 1 <span className="text-rose-600">*</span>
                  <input
                    name="address_1"
                    type="text"
                    autoComplete="address-line1"
                    required
                    maxLength={255}
                    placeholder="Building, street or locality"
                    className={fieldClassName}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Address line 2 <span className="text-rose-600">*</span>
                  <input
                    name="address_2"
                    type="text"
                    autoComplete="address-line2"
                    required
                    maxLength={255}
                    placeholder="Apartment, floor or area"
                    className={fieldClassName}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Sector <span className="text-rose-600">*</span>
                  <input
                    name="sector"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Enter sector"
                    className={fieldClassName}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Landmark <span className="text-rose-600">*</span>
                  <input
                    name="landmark"
                    type="text"
                    required
                    maxLength={255}
                    placeholder="Nearby landmark"
                    className={fieldClassName}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  State / UT <span className="text-rose-600">*</span>
                  <select
                    name="state_id"
                    value={selectedStateId}
                    onChange={(event) => {
                      setSelectedStateId(event.currentTarget.value);
                      setSelectedCityId("");
                      setCities([]);
                      setLocationError(null);
                    }}
                    required
                    disabled={isLoadingStates || states.length === 0}
                    className={fieldClassName}
                  >
                    <option value="">
                      {isLoadingStates ? "Loading states..." : "Select state / UT"}
                    </option>
                    {states.map((state) => (
                      <option key={state.id} value={state.id}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  City <span className="text-rose-600">*</span>
                  <select
                    name="city_id"
                    value={selectedCityId}
                    onChange={(event) =>
                      setSelectedCityId(event.currentTarget.value)
                    }
                    required
                    disabled={
                      !selectedStateId || isLoadingCities || cities.length === 0
                    }
                    className={fieldClassName}
                  >
                    <option value="">
                      {!selectedStateId
                        ? "Choose a state first"
                        : isLoadingCities
                          ? "Loading cities..."
                          : "Select city"}
                    </option>
                    {cities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Industrial services and capabilities
                  <textarea
                    name="description"
                    rows={3}
                    placeholder="Describe your factory, construction, or industrial services"
                    className={`${fieldClassName} resize-y`}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Business logo
                  <input
                    name="logo"
                    type="file"
                    accept="image/*"
                    className={`${fieldClassName} file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700`}
                  />
                </label>
              </div>

              {locationError && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                >
                  {locationError}
                </p>
              )}

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[lab(10_7.05_-29.47)] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Submitting registration..."
                  : "Register as an industrial partner"}
                {!isSubmitting && (
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </form>

            <aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-7">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-blue-200">
                Work with Blinzone
              </span>
              <h2 className="mt-5 text-2xl font-extrabold leading-tight">
                Connect with factory project opportunities.
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Tell us about your industrial capabilities. Our team will
                review your registration and contact you about the next steps.
              </p>
              <ul className="mt-7 space-y-4">
                {[
                  "Connect with factory owners and project teams",
                  "Present your industrial services and capabilities",
                  "Discuss suitable project opportunities",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          d="m4 10 4 4 8-8"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-white/10 pt-5 text-xs leading-5 text-slate-400">
                Register your business to discuss construction, installation,
                maintenance, and other factory-related work.
              </div>
            </aside>
          </div>
        </div>
      </section>

      {showSuccessDialog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="vendor-success-title"
            aria-describedby="vendor-success-message"
            className="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl sm:p-9"
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <svg
                aria-hidden="true"
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  d="m5 12 4 4L19 6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h2
              id="vendor-success-title"
              className="mt-5 text-2xl font-extrabold text-slate-950"
            >
              Registration submitted!
            </h2>
            <p
              id="vendor-success-message"
              className="mt-3 text-sm leading-6 text-slate-600"
            >
              Thank you for registering with Blinzone. Our team will review
              your details and contact you shortly.
            </p>
            <button
              type="button"
              onClick={() => router.push("/thank-you")}
              className="mt-7 inline-flex min-w-36 items-center justify-center rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </>
  );
}

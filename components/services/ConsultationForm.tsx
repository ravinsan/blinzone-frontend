"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type EnquiryServiceOption = {
  id: string;
  name: string;
  categoryName: string;
};

type ApiListResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

type LocationOption = {
  id: number;
  name: string;
};

type Feedback = {
  message: string;
  isError: boolean;
};

type NumericCaptcha = { left: number; right: number };

function createNumericCaptcha(): NumericCaptcha {
  return {
    left: Math.floor(Math.random() * 9) + 1,
    right: Math.floor(Math.random() * 9) + 1,
  };
}

async function getApiErrorMessage(response: Response) {
  const result = (await response.json()) as {
    message?: string;
    errors?: Record<string, string[]>;
  };
  const firstError = Object.values(result.errors ?? {}).flat()[0];

  return firstError || result.message || "The request could not be completed.";
}

export default function ConsultationForm({
  serviceId,
  services = [],
}: {
  serviceId?: string;
  services?: EnquiryServiceOption[];
}) {
  const router = useRouter();
  const [selectedServiceId, setSelectedServiceId] = useState(serviceId ?? "");
  const [states, setStates] = useState<LocationOption[]>([]);
  const [cities, setCities] = useState<LocationOption[]>([]);
  const [selectedStateId, setSelectedStateId] = useState("");
  const [selectedCityId, setSelectedCityId] = useState("");
  const [isLoadingStates, setIsLoadingStates] = useState(true);
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [captcha, setCaptcha] = useState<NumericCaptcha | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStates() {
      try {
        const response = await fetch("/api/frontend/states", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(await getApiErrorMessage(response));
        }

        const result =
          (await response.json()) as ApiListResponse<LocationOption[]>;
        if (result.success !== true || !Array.isArray(result.data)) {
          throw new Error(result.message || "The states API returned invalid data.");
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
          throw new Error(await getApiErrorMessage(response));
        }

        const result =
          (await response.json()) as ApiListResponse<LocationOption[]>;
        if (result.success !== true || !Array.isArray(result.data)) {
          throw new Error(result.message || "The cities API returned invalid data.");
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

  useEffect(() => {
    const timer = window.setTimeout(
      () => setCaptcha(createNumericCaptcha()),
      0,
    );
    return () => window.clearTimeout(timer);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captcha || Number(captchaAnswer) !== captcha.left + captcha.right) {
      setFeedback({
        message: "Please enter the correct numeric captcha answer.",
        isError: true,
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = {
      service_id: Number(selectedServiceId),
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      address: String(formData.get("address") ?? "").trim(),
      state_id: Number(selectedStateId),
      city_id: Number(selectedCityId),
      pincode: String(formData.get("pincode") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    setIsSubmitting(true);
    setFeedback(null);
    try {
      const response = await fetch("/api/frontend/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(await getApiErrorMessage(response));
      }

      await response.json();
      setShowSuccessDialog(true);
    } catch (error) {
      setFeedback({
        message:
          error instanceof Error
            ? error.message
            : "Could not submit your enquiry. Please try again.",
        isError: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClassName =
    "mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-[lab(11_5.92_-30.18)] outline-none transition placeholder:text-zinc-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <>
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_16px_45px_rgba(30,64,175,0.08)] sm:p-7"
    >
      <div className="mb-5">
        <h3 className="mt-1 text-xl font-bold text-indigo-950">
          Discuss Your Factory Project
        </h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={255}
            placeholder="Your full name"
            className={fieldClassName}
          />
        </label>

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={255}
            placeholder="you@example.com"
            className={fieldClassName}
          />
        </label>

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
          Mobile number
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            minLength={10}
            maxLength={18}
            required
            placeholder="+91 70115 56425"
            className={fieldClassName}
          />
        </label>

        {serviceId ? (
          <input type="hidden" name="service_id" value={serviceId} />
        ) : (
          <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
            Project / service type
            <select
              name="service_id"
              value={selectedServiceId}
              onChange={(event) =>
                setSelectedServiceId(event.currentTarget.value)
              }
              required
              className={fieldClassName}
            >
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.categoryName} - {service.name}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
          State / UT
          <select
            name="state_id"
            value={selectedStateId}
            onChange={(event) => {
              setSelectedStateId(event.currentTarget.value);
              setCities([]);
              setSelectedCityId("");
              setIsLoadingCities(false);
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

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
          City
          <select
            name="city_id"
            value={selectedCityId}
            onChange={(event) => setSelectedCityId(event.currentTarget.value)}
            required
            disabled={!selectedStateId || isLoadingCities || cities.length === 0}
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

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)] sm:col-span-2">
          Factory / Project Site Address
          <textarea
            name="address"
            autoComplete="street-address"
            rows={2}
            maxLength={255}
            required
            placeholder="Enter the             Factory / Project Site Address"
            className={`${fieldClassName} resize-y`}
          />
        </label>

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
          Pincode
          <input
            type="text"
            name="pincode"
            inputMode="numeric"
            pattern="[0-9]{6}"
            minLength={6}
            maxLength={6}
            required
            placeholder="201006"
            className={fieldClassName}
          />
        </label>

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)]">
          Captcha: {captcha ? `${captcha.left} + ${captcha.right}` : "Loading"}
          <input
            type="text"
            name="captcha"
            inputMode="numeric"
            pattern="[0-9]+"
            autoComplete="off"
            required
            value={captchaAnswer}
            onChange={(event) =>
              setCaptchaAnswer(
                event.currentTarget.value.replace(/\D/g, "").slice(0, 2),
              )
            }
            placeholder="Enter answer"
            className={fieldClassName}
          />
        </label>

        <label className="text-sm font-semibold text-[lab(11_5.92_-30.18)] sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={3}
            required
            placeholder="Describe the factory work or project you need..."
            className={`${fieldClassName} resize-y`}
          />
        </label>
      </div>

      {locationError && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {locationError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 w-full rounded-lg bg-[lab(10_7.05_-29.47)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[lab(62_57.35_71.1)] focus-visible:outline-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting
          ? "Submitting project enquiry..."
          : "Request project consultation"}
      </button>

      {feedback && (
        <p
          role={feedback.isError ? "alert" : "status"}
          className={`mt-3 rounded-lg px-3 py-2 text-sm ${
            feedback.isError
              ? "bg-red-50 text-red-800"
              : "bg-emerald-50 text-emerald-800"
          }`}
        >
          {feedback.message}
        </p>
      )}
    </form>
    {showSuccessDialog && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-indigo-950/55 p-4 backdrop-blur-sm">
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="enquiry-success-title"
          aria-describedby="enquiry-success-message"
          className="w-full max-w-md rounded-2xl bg-white p-7 text-center shadow-2xl sm:p-9"
        >
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <svg
              aria-hidden="true"
              className="h-7 w-7"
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
            id="enquiry-success-title"
            className="mt-5 text-2xl font-extrabold text-indigo-950"
          >
            Request sent successfully!
          </h2>
          <p
            id="enquiry-success-message"
            className="mt-2 text-sm leading-6 text-zinc-600"
          >
            Thank you for sharing your project requirements. Our team will get
            in touch with you soon.
          </p>
          <button
            type="button"
            onClick={() => router.push("/thank-you")}
            className="mt-6 inline-flex min-w-28 items-center justify-center rounded-lg bg-[lab(10_7.05_-29.47)] px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            OK
          </button>
        </div>
      </div>
    )}
    </>
  );
}

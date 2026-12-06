"use client";

import { useEffect, useState, type FormEvent } from "react";
import { serviceCatalog } from "@/lib/serviceCatalog";

const citiesByState = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Tirupati", "Other"],
  "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Other"],
  Assam: ["Guwahati", "Dibrugarh", "Silchar", "Other"],
  Bihar: ["Patna", "Gaya", "Muzaffarpur", "Other"],
  Chhattisgarh: ["Raipur", "Bilaspur", "Durg", "Other"],
  Goa: ["Panaji", "Margao", "Vasco da Gama", "Other"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Other"],
  Haryana: ["Gurugram", "Faridabad", "Panipat", "Other"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Manali", "Other"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Other"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Other"],
  Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Other"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Other"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Other"],
  Manipur: ["Imphal", "Churachandpur", "Thoubal", "Other"],
  Meghalaya: ["Shillong", "Tura", "Other"],
  Mizoram: ["Aizawl", "Lunglei", "Other"],
  Nagaland: ["Kohima", "Dimapur", "Other"],
  Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Other"],
  Punjab: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Other"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Other"],
  Sikkim: ["Gangtok", "Namchi", "Other"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Other"],
  Telangana: ["Hyderabad", "Warangal", "Karimnagar", "Other"],
  Tripura: ["Agartala", "Other"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Noida", "Ghaziabad", "Other"],
  Uttarakhand: ["Dehradun", "Haridwar", "Rishikesh", "Other"],
  "West Bengal": ["Kolkata", "Siliguri", "Asansol", "Durgapur", "Other"],
  "Andaman and Nicobar Islands": ["Port Blair", "Other"],
  Chandigarh: ["Chandigarh", "Other"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Silvassa", "Daman", "Other"],
  Delhi: ["New Delhi", "Other"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Other"],
  Ladakh: ["Leh", "Kargil", "Other"],
  Lakshadweep: ["Kavaratti", "Other"],
  Puducherry: ["Puducherry", "Karaikal", "Other"],
} as const;

type IndianState = keyof typeof citiesByState;
type Feedback = { message: string };
type NumericCaptcha = { left: number; right: number };

function createNumericCaptcha(): NumericCaptcha {
  return {
    left: Math.floor(Math.random() * 9) + 1,
    right: Math.floor(Math.random() * 9) + 1,
  };
}

function isIndianState(value: string): value is IndianState {
  return Object.prototype.hasOwnProperty.call(citiesByState, value);
}

export default function ConsultationForm({
  serviceId,
}: {
  serviceId?: string;
}) {
  const [selectedServiceId, setSelectedServiceId] = useState(serviceId ?? "");
  const [selectedState, setSelectedState] = useState<IndianState | "">("");
  const [selectedCity, setSelectedCity] = useState("");
  const [otherCity, setOtherCity] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [captcha, setCaptcha] = useState<NumericCaptcha | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const selectedServiceName = serviceCatalog
    .flatMap((category) => category.services)
    .find((service) => service.id === selectedServiceId)?.name;

  useEffect(() => {
    const timer = window.setTimeout(
      () => setCaptcha(createNumericCaptcha()),
      0,
    );
    return () => window.clearTimeout(timer);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captcha || Number(captchaAnswer) !== captcha.left + captcha.right) {
      setFeedback({ message: "Please enter the correct numeric captcha answer." });
      return;
    }

    setFeedback({
      message:
        "This form is a preview and is not connected to receive requests yet. Please contact us by phone or WhatsApp.",
    });
  }

  const fieldClassName =
    "mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_16px_45px_rgba(30,64,175,0.08)] sm:p-7"
    >
      <div className="mb-5">
        <h3 className="mt-1 text-xl font-bold text-indigo-950">
          Get Free Consultation
        </h3>        
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-zinc-700">
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder="Your full name"
            className={fieldClassName}
          />
        </label>

        <label className="text-sm font-semibold text-zinc-700">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className={fieldClassName}
          />
        </label>

        <label className="text-sm font-semibold text-zinc-700">
          Mobile number
          <input
            type="tel"
            name="mobile"
            autoComplete="tel"
            inputMode="tel"
            minLength={10}
            maxLength={18}
            required
            placeholder="+91 87509 86907"
            className={fieldClassName}
          />
        </label>

        {serviceId ? (
          <input type="hidden" name="service" value={serviceId} />
        ) : (
          <label className="text-sm font-semibold text-zinc-700">
            Service
            <select
              name="service"
              value={selectedServiceId}
              onChange={(event) =>
                setSelectedServiceId(event.currentTarget.value)
              }
              required
              className={fieldClassName}
            >
              <option value="">Select a service</option>
              {serviceCatalog.map((category) => (
                <optgroup key={category.slug} label={category.name}>
                  {category.services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        )}

        <label className="text-sm font-semibold text-zinc-700">
          State / UT
          <select
            name="state"
            value={selectedState}
            onChange={(event) => {
              const value = event.currentTarget.value;
              setSelectedState(isIndianState(value) ? value : "");
              setSelectedCity("");
              setOtherCity("");
            }}
            required
            className={fieldClassName}
          >
            <option value="">Select state / UT</option>
            {Object.keys(citiesByState).map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-semibold text-zinc-700">
          City
          <select
            name="city"
            value={selectedCity}
            onChange={(event) => {
              setSelectedCity(event.currentTarget.value);
              setOtherCity("");
            }}
            required
            disabled={!selectedState}
            className={fieldClassName}
          >
            <option value="">
              {selectedState ? "Select city" : "Choose a state first"}
            </option>
            {selectedState &&
              citiesByState[selectedState].map((city) => (
                <option
                  key={city}
                  value={city === "Other" ? "other" : city}
                >
                  {city === "Other" ? "Other / not listed" : city}
                </option>
              ))}
          </select>
        </label>

        {selectedCity === "other" && (
          <label className="text-sm font-semibold text-zinc-700">
            Enter your city
            <input
              type="text"
              name="otherCity"
              value={otherCity}
              onChange={(event) => setOtherCity(event.currentTarget.value)}
              required
              placeholder="Your city"
              className={fieldClassName}
            />
          </label>
        )}

        <label className="text-sm font-semibold text-zinc-700">
          Address
          <textarea
            name="address"
            autoComplete="street-address"
            rows={2}
            required
            placeholder="House number, street, and locality"
            className={`${fieldClassName} resize-y`}
          />
        </label>

        <label className="text-sm font-semibold text-zinc-700 sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={3}
            required
            placeholder="Tell us what you need help with..."
            className={`${fieldClassName} resize-y`}
          />
        </label>

        <label className="text-sm font-semibold text-zinc-700 sm:col-span-2">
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
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Request free consultation
      </button>

      {feedback && (
        <p
          role="status"
          className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900"
        >
          {feedback.message}
        </p>
      )}
    </form>
  );
}

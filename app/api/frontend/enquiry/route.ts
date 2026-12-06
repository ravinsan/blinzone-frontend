import { fetchFrontendApi } from "@/lib/frontendApiServer";

type EnquiryPayload = {
  service_id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  state_id: number;
  city_id: number;
  pincode: string;
  message: string;
};

function isValidEnquiryPayload(value: unknown): value is EnquiryPayload {
  if (typeof value !== "object" || value === null) return false;
  const payload = value as Record<string, unknown>;

  return (
    typeof payload.service_id === "number" &&
    Number.isInteger(payload.service_id) &&
    typeof payload.name === "string" &&
    typeof payload.email === "string" &&
    typeof payload.phone === "string" &&
    typeof payload.address === "string" &&
    typeof payload.state_id === "number" &&
    Number.isInteger(payload.state_id) &&
    typeof payload.city_id === "number" &&
    Number.isInteger(payload.city_id) &&
    typeof payload.pincode === "string" &&
    typeof payload.message === "string"
  );
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "A valid JSON enquiry is required." }, { status: 400 });
  }

  if (!isValidEnquiryPayload(payload)) {
    return Response.json(
      { message: "Please provide all required enquiry details." },
      { status: 400 },
    );
  }

  return fetchFrontendApi("/frontend/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

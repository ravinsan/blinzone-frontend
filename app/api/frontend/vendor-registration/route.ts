import { fetchFrontendApi } from "@/lib/frontendApiServer";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { message: "A valid vendor registration form is required." },
      { status: 400 },
    );
  }

  return fetchFrontendApi("/frontend/vendor-registration", {
    method: "POST",
    body: formData,
  });
}

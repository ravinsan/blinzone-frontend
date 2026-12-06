import { fetchFrontendApi } from "@/lib/frontendApiServer";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ stateId: string }> },
) {
  const { stateId } = await params;
  if (!/^\d+$/.test(stateId) || Number(stateId) <= 0) {
    return Response.json({ message: "A valid state ID is required." }, { status: 400 });
  }

  return fetchFrontendApi(`/frontend/cities/${stateId}`);
}

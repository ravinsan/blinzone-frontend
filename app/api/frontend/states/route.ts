import { fetchFrontendApi } from "@/lib/frontendApiServer";

export async function GET() {
  return fetchFrontendApi("/frontend/states/76");
}

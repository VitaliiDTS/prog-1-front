import { proxyStream } from "@/lib/stream-proxy";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return proxyStream("/notifications/stream", request);
}

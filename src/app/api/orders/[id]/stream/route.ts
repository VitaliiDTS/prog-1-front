import { isUuid } from "@/lib/ids";
import { proxyStream } from "@/lib/stream-proxy";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: RouteContext<"/api/orders/[id]/stream">,
) {
  const { id } = await params;
  if (!isUuid(id)) {
    return new Response("Unknown order", { status: 404 });
  }
  return proxyStream(`/orders/${id}/stream`, request);
}

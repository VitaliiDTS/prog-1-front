import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { fetchApi } from "@/lib/api";
import { isUuid } from "@/lib/ids";
import { sessionToken } from "@/lib/session";

async function askTheBank(path: string): Promise<void> {
  const token = await sessionToken();
  if (token === undefined) {
    return;
  }
  try {
    await fetchApi(path, { method: "POST", token });
  } catch {
    return;
  }
}

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/pay/return/[id]">,
) {
  const { id } = await params;
  if (id === "plus") {
    await askTheBank("/loyalty/plus/check");
    redirect("/account/loyalty");
  }
  if (!isUuid(id)) {
    redirect("/");
  }
  await askTheBank(`/orders/${id}/payment/check`);
  redirect(`/orders/${id}`);
}

import { API_URL } from "./api";
import { sessionToken } from "./session";

export async function proxyStream(
  path: string,
  request: Request,
): Promise<Response> {
  const token = await sessionToken();
  if (token === undefined) {
    return new Response("Sign in first", { status: 401 });
  }
  const upstream = await fetch(`${API_URL}${path}`, {
    headers: { authorization: `Bearer ${token}`, accept: "text/event-stream" },
    cache: "no-store",
    signal: request.signal,
  });
  if (!upstream.ok || upstream.body === null) {
    return new Response("The stream is closed", { status: upstream.status });
  }
  return new Response(upstream.body, {
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
    },
  });
}

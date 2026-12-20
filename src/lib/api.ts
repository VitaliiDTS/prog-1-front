export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api"
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly details: string[] = [],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type QueryParams = Record<string, string | number | undefined>;

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  query?: QueryParams;
  body?: unknown;
  token?: string;
}

interface ErrorBody {
  message?: string | string[];
}

function buildUrl(path: string, query: QueryParams): URL {
  const url = new URL(`${API_URL}${path}`);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }
  return url;
}

async function readError(response: Response, path: string): Promise<ApiError> {
  const fallback = `${response.status} on ${path}`;
  let body: ErrorBody | null = null;
  try {
    body = (await response.json()) as ErrorBody;
  } catch {
    return new ApiError(response.status, fallback);
  }
  if (Array.isArray(body.message)) {
    return new ApiError(
      response.status,
      body.message.join("; ") || fallback,
      body.message,
    );
  }
  return new ApiError(response.status, body.message ?? fallback);
}

export async function fetchApi<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", query = {}, body, token } = options;
  const headers = new Headers();
  if (body !== undefined) {
    headers.set("content-type", "application/json");
  }
  if (token !== undefined) {
    headers.set("authorization", `Bearer ${token}`);
  }
  const response = await fetch(buildUrl(path, query), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  if (!response.ok) {
    throw await readError(response, path);
  }
  if (response.status === 204) {
    return undefined as T;
  }
  return (await response.json()) as T;
}

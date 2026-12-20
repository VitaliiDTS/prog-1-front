const BASE = "http://leleka.invalid";
const BLOCKED = ["/sign-in", "/sign-up"];

export function safeNextPath(value: unknown): string | undefined {
  const path = Array.isArray(value) ? value[0] : value;
  if (typeof path !== "string" || path === "") {
    return undefined;
  }
  let url: URL;
  try {
    url = new URL(path, BASE);
  } catch {
    return undefined;
  }
  if (url.origin !== BASE) {
    return undefined;
  }
  if (BLOCKED.some((blocked) => url.pathname.startsWith(blocked))) {
    return undefined;
  }
  return `${url.pathname}${url.search}`;
}

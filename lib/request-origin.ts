export function hasAllowedOrigin(request: Request, configuredSiteUrl?: string) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const allowed = new Set([new URL(request.url).origin]);
    const configured = configuredSiteUrl?.trim();
    if (configured) allowed.add(new URL(configured).origin);
    return allowed.has(new URL(origin).origin);
  } catch {
    return false;
  }
}

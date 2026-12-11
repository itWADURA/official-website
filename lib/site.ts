const configuredSite = process.env.NEXT_PUBLIC_SITE_URL || "https://www.itwadura.com";
const parsed = new URL(configuredSite);
if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password || parsed.pathname !== "/" || parsed.search || parsed.hash) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, query, or credentials.");
}
export const SITE_URL = parsed.origin;

import { BASE_PATH } from "./basePath";

/**
 * Public address of this build, used for canonicals, the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL at build time; without it, a /jcea build points at
 * the test address and a root build at the official domain.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (BASE_PATH ? `https://hanji.lampbotics.com${BASE_PATH}` : "https://jceasia.org")
).replace(/\/+$/, "");

/** Absolute URL for an app path ("/article/12"). The home page is the bare site URL. */
export function absoluteUrl(path: string): string {
  if (path === "/") return new URL(SITE_URL).pathname === "/" ? `${SITE_URL}/` : SITE_URL;
  return `${SITE_URL}${path}`;
}

export function canonical(path: string) {
  return { canonical: absoluteUrl(path) };
}

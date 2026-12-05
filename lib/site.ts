/**
 * Canonical origin of the public site.
 *
 * Production is self-hosted at tikkunkaruna.com; the Vercel deployment is a
 * separate build that must point its canonicals to the real domain. Override
 * with NEXT_PUBLIC_SITE_URL only if the public domain ever changes.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tikkunkaruna.com"
).replace(/\/+$/, "")

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

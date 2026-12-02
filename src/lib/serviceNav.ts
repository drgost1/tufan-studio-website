/**
 * Slugs and menu labels of the hire pages, and nothing else. The navigation is
 * on every page, so it imports this file rather than servicePages.ts: that one
 * carries the full copy of all three pages and would ride along in every bundle.
 */
export const SERVICE_NAV_LABELS = {
  "fivem-developer": "FiveM Developer",
  "web-developer": "Web Developer",
  "roblox-developer": "Roblox Developer",
} as const;

export type ServiceSlug = keyof typeof SERVICE_NAV_LABELS;

export const SERVICE_NAV = (Object.keys(SERVICE_NAV_LABELS) as ServiceSlug[]).map((slug) => ({
  slug,
  navLabel: SERVICE_NAV_LABELS[slug],
}));

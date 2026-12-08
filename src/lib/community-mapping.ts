import { VISTAS_NEIGHBORHOODS } from '@/constants/vistas-neighborhoods';

/** Display name → slug for navigation and routing (sourced from fact-checked profiles). */
export const COMMUNITY_MAPPING: Record<string, string> = Object.fromEntries(
  VISTAS_NEIGHBORHOODS.map((hood) => [hood.name, hood.slug]),
);

export function getCommunitySlug(displayName: string): string {
  return (
    COMMUNITY_MAPPING[displayName] ||
    displayName.toLowerCase().replace(/\s+/g, '-')
  );
}

export function getCommunityDisplayName(slug: string): string {
  const hood = VISTAS_NEIGHBORHOODS.find((entry) => entry.slug === slug);
  if (hood) return hood.name;
  return slug.replace(/[-_]/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getAvailableCommunities(): string[] {
  return VISTAS_NEIGHBORHOODS.map((hood) => hood.name);
}

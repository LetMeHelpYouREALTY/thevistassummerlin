import { VISTAS_NEIGHBORHOODS } from '@/constants/vistas-neighborhoods';

/**
 * Lightweight neighborhood list for nav/helpers.
 * Facts live in `vistas-neighborhoods.ts` — do not invent prices here.
 */
export const neighborhoods = VISTAS_NEIGHBORHOODS.map((hood) => ({
  name: hood.name,
  slug: hood.slug,
  description: hood.headline,
  priceRange: 'Verify on MLS',
}));

export const getNeighborhoodBySlug = (slug: string) => {
  return neighborhoods.find((neighborhood) => neighborhood.slug === slug);
};

export const getNeighborhoodNames = () => {
  return neighborhoods.map((neighborhood) => neighborhood.name);
};

export const getNeighborhoodSlugs = () => {
  return neighborhoods.map((neighborhood) => neighborhood.slug);
};

export const NEIGHBORHOOD_COUNT = neighborhoods.length;

export interface PressItem {
  outlet: string;
  title: string;
  url: string;
}

/**
 * Third-party press coverage, keyed by product name (or company name for
 * companies without a product list). Every link was checked to load and to
 * be about that product. Add new coverage here; the pages pick it up.
 */
export const press: Record<string, PressItem[]> = {};

export const pressFor = (name: string): PressItem[] => press[name] ?? [];

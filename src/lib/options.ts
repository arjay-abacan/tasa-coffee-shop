import type {
  CategoryFilter,
  GrindSize,
  Option,
  ProductCategory,
  RoastLevel,
  SortOption,
} from '@/types/product'

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  beans: 'Coffee beans',
  brewers: 'Brewers',
  accessories: 'Accessories',
}

export const CATEGORY_OPTIONS: readonly Option<CategoryFilter>[] = [
  { value: 'all', label: 'All' },
  { value: 'beans', label: CATEGORY_LABELS.beans },
  { value: 'brewers', label: CATEGORY_LABELS.brewers },
  { value: 'accessories', label: CATEGORY_LABELS.accessories },
]

export const SORT_OPTIONS: readonly Option<SortOption>[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'name', label: 'Name: A to Z' },
]

export const ROAST_LABELS: Record<RoastLevel, string> = {
  light: 'Light roast',
  medium: 'Medium roast',
  'medium-dark': 'Medium-dark roast',
  dark: 'Dark roast',
}

export const GRIND_OPTIONS: readonly Option<GrindSize>[] = [
  { value: 'whole-bean', label: 'Whole bean' },
  { value: 'espresso', label: 'Espresso (fine)' },
  { value: 'pour-over', label: 'Pour-over (medium)' },
  { value: 'french-press', label: 'French press (coarse)' },
]

export const DEFAULT_GRIND: GrindSize = 'whole-bean'

/** Type guard: is `value` one of the option values? Narrows a plain string to the union. */
export function isOptionValue<TValue extends string>(
  options: readonly Option<TValue>[],
  value: string | null | undefined,
): value is TValue {
  return options.some((option) => option.value === value)
}

/** Looks up an option's label, falling back to the raw value. */
export function getOptionLabel<TValue extends string>(
  options: readonly Option<TValue>[],
  value: TValue,
): string {
  return options.find((option) => option.value === value)?.label ?? value
}

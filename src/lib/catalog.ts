import { products } from '@/data/products'
import { CATEGORY_LABELS, ROAST_LABELS } from '@/lib/options'
import type { Product, ProductFilters, ProductSpec, SortOption, StockStatus } from '@/types/product'

export const DEFAULT_FILTERS: ProductFilters = {
  query: '',
  category: 'all',
  sort: 'featured',
}

/** At or below this many units, the shop shows an "Only N left" badge. */
export const LOW_STOCK_THRESHOLD = 5

export function getProductById(productId: string): Product | undefined {
  return products.find((product) => product.id === productId)
}

export function getStockStatus(product: Product): StockStatus {
  if (product.stock === 0) return 'sold-out'
  if (product.stock <= LOW_STOCK_THRESHOLD) return 'low-stock'
  return 'in-stock'
}

/** Rows for the details table: the coffee profile for beans, then the product's own specs. */
export function getProductDetails(product: Product): ProductSpec[] {
  if (product.category !== 'beans') return product.specs

  const { coffee } = product
  return [
    { label: 'Origin', value: coffee.origin },
    { label: 'Variety', value: coffee.variety },
    { label: 'Process', value: coffee.process },
    { label: 'Altitude', value: `${coffee.altitudeMasl.toLocaleString('en-PH')} masl` },
    { label: 'Roast', value: ROAST_LABELS[coffee.roast] },
    ...product.specs,
  ]
}

/** Text the search box matches against: name, description, category and coffee details. */
function searchableText(product: Product): string {
  const parts = [product.name, product.shortDescription, CATEGORY_LABELS[product.category]]
  if (product.category === 'beans') {
    parts.push(product.coffee.origin, product.coffee.variety, ...product.coffee.tastingNotes)
  }
  return parts.join(' ').toLowerCase()
}

const compareBySort: Record<SortOption, (a: Product, b: Product) => number> = {
  // Featured products first; Array.prototype.sort is stable, so catalogue order is kept within each group.
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  name: (a, b) => a.name.localeCompare(b.name),
}

/** Applies the search text, category and sort order. Returns a new array. */
export function filterProducts(list: readonly Product[], filters: ProductFilters): Product[] {
  const terms = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  return list
    .filter((product) => filters.category === 'all' || product.category === filters.category)
    .filter((product) => {
      const text = searchableText(product)
      return terms.every((term) => text.includes(term))
    })
    .sort(compareBySort[filters.sort])
}

/** Other products in the same category, in stock first. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((candidate) => candidate.id !== product.id && candidate.category === product.category)
    .sort((a, b) => Number(b.stock > 0) - Number(a.stock > 0))
    .slice(0, limit)
}

export function hasActiveFilters(filters: ProductFilters): boolean {
  return filters.query.trim() !== '' || filters.category !== DEFAULT_FILTERS.category
}

/** The three sections of the shop. */
export type ProductCategory = 'beans' | 'brewers' | 'accessories'

export type RoastLevel = 'light' | 'medium' | 'medium-dark' | 'dark'

/** How a bag of beans is ground before it ships. */
export type GrindSize = 'whole-bean' | 'espresso' | 'pour-over' | 'french-press'

/** Which illustration the product image draws. */
export type ProductArtKind =
  'bag' | 'dripper' | 'kettle' | 'grinder' | 'press' | 'scale' | 'filters' | 'mug'

/** Colours and shape for a product's built-in SVG illustration. */
export interface ProductArt {
  kind: ProductArtKind
  /** Tile background behind the illustration. */
  background: string
  primary: string
  accent: string
  /** Short text printed on coffee bags, such as "SAGADA". */
  label?: string
}

/** One row of the specifications table on the detail page. */
export interface ProductSpec {
  label: string
  value: string
}

/** Farm and roast details that only coffee beans have. */
export interface CoffeeProfile {
  origin: string
  variety: string
  process: string
  altitudeMasl: number
  roast: RoastLevel
  tastingNotes: string[]
}

/** Fields every product shares. */
interface ProductBase {
  /** URL-safe slug, used in /products/:productId. */
  id: string
  name: string
  /** Price in Philippine pesos. */
  price: number
  /** Unit shown next to the price, such as "250 g bag". */
  unit: string
  shortDescription: string
  description: string[]
  stock: number
  rating: number
  reviewCount: number
  featured: boolean
  art: ProductArt
  specs: ProductSpec[]
}

export interface CoffeeBeanProduct extends ProductBase {
  category: 'beans'
  coffee: CoffeeProfile
}

export interface GearProduct extends ProductBase {
  category: 'brewers' | 'accessories'
}

/** A product is either a bag of beans or a piece of gear. Checking `category` narrows it. */
export type Product = CoffeeBeanProduct | GearProduct

export type StockStatus = 'in-stock' | 'low-stock' | 'sold-out'

export type CategoryFilter = ProductCategory | 'all'

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'name'

/** Listing page filters, kept in the listing page's state. */
export interface ProductFilters {
  query: string
  category: CategoryFilter
  sort: SortOption
}

/** A value and its label, for toggle groups and selects. */
export interface Option<TValue extends string> {
  value: TValue
  label: string
}

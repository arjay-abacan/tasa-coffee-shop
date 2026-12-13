import { SearchXIcon } from 'lucide-react'
import { useState } from 'react'
import { ProductArt } from '@/components/product/ProductArt'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductToolbar } from '@/components/product/ProductToolbar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { products } from '@/data/products'
import { useScrollToTop } from '@/hooks/useScrollToTop'
import { DEFAULT_FILTERS, filterProducts, hasActiveFilters } from '@/lib/catalog'
import { pluralize } from '@/lib/format'
import type { ProductFilters } from '@/types/product'

const HERO_ART = products.filter((product) => product.art.kind === 'bag').slice(0, 3)

export function ProductListPage() {
  // This page owns the filters: the toolbar changes them and the grid is filtered by them.
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS)
  // The visible list is calculated from the filters on each render, not stored.
  const visibleProducts = filterProducts(products, filters)
  useScrollToTop()

  function updateFilters(patch: Partial<ProductFilters>) {
    setFilters((current) => ({ ...current, ...patch }))
  }

  return (
    <div className="flex flex-col gap-8">
      <title>Shop · Tasa Coffee Supply</title>

      <section className="grid items-center gap-6 overflow-hidden rounded-2xl bg-secondary px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-[1fr_auto]">
        <div className="flex max-w-xl flex-col gap-3">
          <Badge variant="outline" className="bg-background">
            Roasted every week in Quezon City
          </Badge>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Philippine specialty coffee, from the farm to your tasa.
          </h1>
          <p className="text-muted-foreground">
            Single-origin beans from Sagada to Mt. Apo, ground the way you brew, plus the gear to
            brew them well. Free shipping on orders of ₱1,500 and up.
          </p>
        </div>
        <div className="hidden gap-3 md:flex" aria-hidden="true">
          {HERO_ART.map((product, index) => (
            <ProductArt
              key={product.id}
              art={product.art}
              className={
                index === 1 ? 'size-36 rounded-xl lg:size-40' : 'mt-8 size-28 rounded-xl lg:size-32'
              }
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="catalogue-heading" className="flex flex-col gap-4">
        <h2 id="catalogue-heading" className="sr-only">
          Products
        </h2>
        <ProductToolbar filters={filters} onChange={updateFilters} />
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing {pluralize(visibleProducts.length, 'product')}
          {hasActiveFilters(filters) && ` of ${products.length}`}
        </p>

        {visibleProducts.length > 0 ? (
          <ProductGrid products={visibleProducts} />
        ) : (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchXIcon />
              </EmptyMedia>
              <EmptyTitle>No products match</EmptyTitle>
              <EmptyDescription>
                {filters.query.trim()
                  ? `Nothing matches “${filters.query.trim()}”. Try another word or category.`
                  : 'There is nothing in this category yet.'}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" onClick={() => updateFilters(DEFAULT_FILTERS)}>
                Clear filters
              </Button>
            </EmptyContent>
          </Empty>
        )}
      </section>
    </div>
  )
}

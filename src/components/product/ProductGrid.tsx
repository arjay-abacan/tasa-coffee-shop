import { ProductCard } from '@/components/product/ProductCard'
import { cn } from '@/lib/utils'
import type { Product } from '@/types/product'

interface ProductGridProps {
  products: readonly Product[]
  className?: string
}

export function ProductGrid({ products, className }: ProductGridProps) {
  return (
    <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', className)}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}

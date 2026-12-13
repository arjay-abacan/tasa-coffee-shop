import { StarIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { getStockStatus } from '@/lib/catalog'
import { CATEGORY_LABELS, ROAST_LABELS } from '@/lib/options'
import { cn } from '@/lib/utils'
import type { Product } from '@/types/product'

interface ProductBadgesProps {
  product: Product
  className?: string
}

/** Roast (or category) and stock badges. */
export function ProductBadges({ product, className }: ProductBadgesProps) {
  const stock = getStockStatus(product)

  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      <Badge variant="secondary">
        {product.category === 'beans'
          ? ROAST_LABELS[product.coffee.roast]
          : CATEGORY_LABELS[product.category]}
      </Badge>
      {product.featured && <Badge variant="outline">Best seller</Badge>}
      {stock === 'sold-out' && <Badge variant="destructive">Sold out</Badge>}
      {stock === 'low-stock' && <Badge variant="outline">Only {product.stock} left</Badge>}
    </div>
  )
}

interface ProductRatingProps {
  rating: number
  reviewCount: number
  className?: string
}

export function ProductRating({ rating, reviewCount, className }: ProductRatingProps) {
  return (
    <p className={cn('flex items-center gap-1 text-sm', className)}>
      <StarIcon className="size-4 fill-amber-400 text-amber-500" aria-hidden="true" />
      <span className="font-medium" aria-hidden="true">
        {rating.toFixed(1)}
      </span>
      <span className="text-muted-foreground" aria-hidden="true">
        ({reviewCount})
      </span>
      <span className="sr-only">
        Rated {rating.toFixed(1)} out of 5 from {reviewCount} reviews
      </span>
    </p>
  )
}

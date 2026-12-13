import { ShoppingBagIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductArt } from '@/components/product/ProductArt'
import { ProductBadges, ProductRating } from '@/components/product/ProductMeta'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useAddToCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/format'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useAddToCart()
  const detailPath = `/products/${product.id}`
  const soldOut = product.stock === 0

  return (
    <Card className="h-full gap-0 pt-0 transition-shadow hover:shadow-md">
      {/* The title below is the accessible link; this image link is a larger click target for mouse users. */}
      <Link to={detailPath} tabIndex={-1} aria-hidden="true">
        <ProductArt art={product.art} className="aspect-4/3 w-full" />
      </Link>
      <CardHeader className="gap-2 pt-4">
        <ProductBadges product={product} />
        <CardTitle className="font-heading text-lg">
          <Link to={detailPath} className="underline-offset-4 hover:underline">
            {product.name}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-2">{product.shortDescription}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex items-end justify-between gap-2 py-4">
        <div>
          <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
          <p className="text-xs text-muted-foreground">{product.unit}</p>
        </div>
        <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1" disabled={soldOut} onClick={() => addToCart(product)}>
          {soldOut ? (
            'Sold out'
          ) : (
            <>
              <ShoppingBagIcon data-icon="inline-start" />
              Add to cart
            </>
          )}
        </Button>
        <Button variant="outline" asChild>
          <Link to={detailPath}>Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

import { PackageSearchIcon } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProductArt } from '@/components/product/ProductArt'
import { ProductDetailsCard } from '@/components/product/ProductDetailsCard'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductBadges, ProductRating } from '@/components/product/ProductMeta'
import { PurchasePanel } from '@/components/product/PurchasePanel'
import { Badge } from '@/components/ui/badge'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { Separator } from '@/components/ui/separator'
import { useScrollToTop } from '@/hooks/useScrollToTop'
import { getProductById, getRelatedProducts } from '@/lib/catalog'
import { formatPrice } from '@/lib/format'
import { CATEGORY_LABELS } from '@/lib/options'
import type { Product } from '@/types/product'

export function ProductDetailPage() {
  const { productId = '' } = useParams<'productId'>()
  const product = getProductById(productId)
  useScrollToTop(productId)

  if (!product) return <ProductNotFound productId={productId} />

  // The key resets the grind and quantity pickers when moving to a related product.
  return <ProductDetail key={product.id} product={product} />
}

interface ProductDetailProps {
  product: Product
}

function ProductDetail({ product }: ProductDetailProps) {
  const related = getRelatedProducts(product)
  const categoryLabel = CATEGORY_LABELS[product.category]

  return (
    <div className="flex flex-col gap-10">
      <title>{`${product.name} · Tasa Coffee Supply`}</title>

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/">Shop</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>{categoryLabel}</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <ProductArt
          art={product.art}
          title={product.name}
          className="aspect-square w-full rounded-2xl md:sticky md:top-24 md:self-start"
        />

        <div className="flex flex-col gap-5">
          <ProductBadges product={product} />
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
          </div>
          <p>
            <span className="text-3xl font-semibold">{formatPrice(product.price)}</span>
            <span className="text-muted-foreground"> / {product.unit}</span>
          </p>
          <p className="leading-relaxed text-muted-foreground">{product.shortDescription}</p>

          {product.category === 'beans' && (
            <div className="flex flex-col gap-2">
              <h2 className="text-sm font-medium">Tasting notes</h2>
              <ul className="flex flex-wrap gap-2">
                {product.coffee.tastingNotes.map((note) => (
                  <li key={note}>
                    <Badge variant="outline" className="h-6 px-2.5">
                      {note}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Separator />
          <PurchasePanel product={product} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-heading text-lg">
              About this {product.category === 'beans' ? 'coffee' : 'product'}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </CardContent>
        </Card>
        <ProductDetailsCard product={product} />
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="flex flex-col gap-4">
          <h2 id="related-heading" className="font-heading text-2xl font-semibold tracking-tight">
            More {categoryLabel.toLowerCase()}
          </h2>
          <ProductGrid products={related} className="xl:grid-cols-3" />
        </section>
      )}
    </div>
  )
}

interface ProductNotFoundProps {
  productId: string
}

function ProductNotFound({ productId }: ProductNotFoundProps) {
  return (
    <Empty className="min-h-[50vh] border">
      <title>Product not found · Tasa Coffee Supply</title>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PackageSearchIcon />
        </EmptyMedia>
        <EmptyTitle className="text-lg">
          <h1>Product not found</h1>
        </EmptyTitle>
        <EmptyDescription>
          We could not find a product called “{productId}”. It may have been renamed or removed.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link to="/">Back to the shop</Link>
        </Button>
      </EmptyContent>
    </Empty>
  )
}

import { Fragment } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { getProductDetails } from '@/lib/catalog'
import type { Product } from '@/types/product'

interface ProductDetailsCardProps {
  product: Product
}

export function ProductDetailsCard({ product }: ProductDetailsCardProps) {
  const details = getProductDetails(product)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-lg">Details</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-3 text-sm">
          {details.map((detail, index) => (
            <Fragment key={detail.label}>
              {index > 0 && <Separator />}
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{detail.label}</dt>
                <dd className="text-right font-medium">{detail.value}</dd>
              </div>
            </Fragment>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}

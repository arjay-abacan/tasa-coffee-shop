import { ShoppingCartIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CartLineItem } from '@/components/cart/CartLineItem'
import { ClearCartButton } from '@/components/cart/ClearCartButton'
import { OrderSummary } from '@/components/cart/OrderSummary'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { useCartContents } from '@/hooks/useCart'
import { useScrollToTop } from '@/hooks/useScrollToTop'
import { pluralize } from '@/lib/format'

export function CartPage() {
  const { lines, summary } = useCartContents()
  useScrollToTop()

  if (lines.length === 0) return <EmptyCart />

  return (
    <div className="flex flex-col gap-6">
      <title>{`Cart (${summary.itemCount}) · Tasa Coffee Supply`}</title>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">Your cart</h1>
          <p className="text-muted-foreground">
            {pluralize(summary.itemCount, 'item')} in {pluralize(lines.length, 'line')}
          </p>
        </div>
        <ClearCartButton itemCount={summary.itemCount} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
        <Card className="gap-0 py-0">
          <ul className="divide-y" aria-label="Cart items">
            {lines.map((line) => (
              <CartLineItem key={line.lineId} line={line} />
            ))}
          </ul>
        </Card>
        <OrderSummary summary={summary} className="lg:sticky lg:top-24" />
      </div>
    </div>
  )
}

function EmptyCart() {
  return (
    <Empty className="min-h-[50vh] border">
      <title>Cart · Tasa Coffee Supply</title>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ShoppingCartIcon />
        </EmptyMedia>
        <EmptyTitle className="text-lg">
          <h1>Your cart is empty</h1>
        </EmptyTitle>
        <EmptyDescription>
          Find a coffee you will love, from bright Sagada Typica to bold Batangas Barako.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link to="/">Browse the shop</Link>
        </Button>
      </EmptyContent>
    </Empty>
  )
}

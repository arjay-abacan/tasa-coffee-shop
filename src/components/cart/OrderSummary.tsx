import { Link } from 'react-router-dom'
import { CheckoutDialog } from '@/components/cart/CheckoutDialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { FREE_SHIPPING_THRESHOLD } from '@/lib/cart'
import { formatPrice, pluralize } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { CartSummary } from '@/types/cart'

interface OrderSummaryProps {
  summary: CartSummary
  className?: string
}

export function OrderSummary({ summary, className }: OrderSummaryProps) {
  const progress = Math.min(100, (summary.subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="font-heading text-lg">Order summary</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 text-sm">
        <SummaryRow
          label={`Subtotal (${pluralize(summary.itemCount, 'item')})`}
          value={formatPrice(summary.subtotal)}
        />
        <SummaryRow
          label="Shipping"
          value={summary.shippingFee === 0 ? 'Free' : formatPrice(summary.shippingFee)}
        />
        <div className="flex flex-col gap-2 rounded-lg bg-secondary p-3 text-secondary-foreground">
          <p>
            {summary.amountToFreeShipping > 0
              ? `Add ${formatPrice(summary.amountToFreeShipping)} more for free shipping.`
              : 'You have free shipping.'}
          </p>
          <Progress value={progress} aria-label="Progress towards free shipping" />
        </div>
        <Separator />
        <SummaryRow label="Total" value={formatPrice(summary.total)} emphasis />
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <CheckoutDialog summary={summary} />
        <Button variant="ghost" className="w-full" asChild>
          <Link to="/">Continue shopping</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

interface SummaryRowProps {
  label: string
  value: string
  emphasis?: boolean
}

function SummaryRow({ label, value, emphasis = false }: SummaryRowProps) {
  return (
    <div className={cn('flex justify-between gap-4', emphasis && 'text-base font-semibold')}>
      <span className={cn(!emphasis && 'text-muted-foreground')}>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  )
}

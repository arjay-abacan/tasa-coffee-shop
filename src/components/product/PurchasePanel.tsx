import { CircleCheckIcon, ShoppingBagIcon, TruckIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QuantityStepper } from '@/components/common/QuantityStepper'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useAddToCart, useQuantityInCart } from '@/hooks/useCart'
import { getStockStatus } from '@/lib/catalog'
import { formatPrice } from '@/lib/format'
import { DEFAULT_GRIND, GRIND_OPTIONS, isOptionValue } from '@/lib/options'
import type { GrindSize, Product } from '@/types/product'

interface PurchasePanelProps {
  product: Product
}

/**
 * Grind and quantity pickers for the detail page. The picks are local UI state;
 * only "Add to cart" touches the shared Zustand cart.
 */
export function PurchasePanel({ product }: PurchasePanelProps) {
  const [grind, setGrind] = useState<GrindSize>(DEFAULT_GRIND)
  const [quantity, setQuantity] = useState(1)
  const addToCart = useAddToCart()
  const inCart = useQuantityInCart(product.id)

  const isBeans = product.category === 'beans'
  const available = Math.max(0, product.stock - inCart)
  const chosenQuantity = Math.min(quantity, Math.max(available, 1))
  const stock = getStockStatus(product)

  function handleAddToCart() {
    addToCart(product, { quantity: chosenQuantity, grind: isBeans ? grind : null })
    setQuantity(1)
  }

  return (
    <div className="flex flex-col gap-4">
      {isBeans && (
        <div className="grid gap-2">
          <Label htmlFor="grind-select">Grind</Label>
          <Select
            value={grind}
            onValueChange={(value) => {
              if (isOptionValue(GRIND_OPTIONS, value)) setGrind(value)
            }}
            disabled={stock === 'sold-out'}
          >
            <SelectTrigger id="grind-select" className="w-full sm:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {GRIND_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="grid gap-2">
        <span className="text-sm font-medium">Quantity</span>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <QuantityStepper
            value={chosenQuantity}
            max={Math.max(available, 1)}
            onChange={setQuantity}
            itemName={product.name}
          />
          <Button
            size="lg"
            className="h-10 sm:flex-1"
            disabled={available === 0}
            onClick={handleAddToCart}
          >
            <ShoppingBagIcon data-icon="inline-start" />
            {stock === 'sold-out'
              ? 'Sold out'
              : `Add to cart · ${formatPrice(product.price * chosenQuantity)}`}
          </Button>
        </div>
      </div>

      <StockNote product={product} available={available} />

      {inCart > 0 && (
        <p className="flex items-center gap-2 text-sm">
          <CircleCheckIcon className="size-4 text-emerald-600" aria-hidden="true" />
          <span>
            {inCart} in your cart.{' '}
            <Link to="/cart" className="font-medium underline underline-offset-4">
              View cart
            </Link>
          </span>
        </p>
      )}
    </div>
  )
}

interface StockNoteProps {
  product: Product
  available: number
}

function StockNote({ product, available }: StockNoteProps) {
  const stock = getStockStatus(product)

  let message = 'In stock. Ships in 1 to 2 days within Metro Manila.'
  if (stock === 'sold-out') message = 'Sold out. The next roast is coming soon.'
  else if (available === 0) message = `You have all ${product.stock} in stock in your cart.`
  else if (stock === 'low-stock') message = `Only ${product.stock} left in stock. Order soon.`

  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <TruckIcon className="size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

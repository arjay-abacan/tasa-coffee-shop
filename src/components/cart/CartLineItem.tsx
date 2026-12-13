import { Trash2Icon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { QuantityStepper } from '@/components/common/QuantityStepper'
import { ProductArt } from '@/components/product/ProductArt'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { CATEGORY_LABELS, getOptionLabel, GRIND_OPTIONS } from '@/lib/options'
import { useCartStore } from '@/store/cartStore'
import type { CartLine } from '@/types/cart'

interface CartLineItemProps {
  line: CartLine
}

export function CartLineItem({ line }: CartLineItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const { product } = line
  const detailPath = `/products/${product.id}`
  const variant = line.grind
    ? getOptionLabel(GRIND_OPTIONS, line.grind)
    : CATEGORY_LABELS[product.category]

  function handleRemove() {
    removeItem(line.lineId)
    toast(`Removed ${product.name}`, { description: variant })
  }

  return (
    <li className="flex gap-4 p-4">
      <Link to={detailPath} tabIndex={-1} aria-hidden="true" className="shrink-0">
        <ProductArt art={product.art} className="size-20 rounded-lg sm:size-24" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={detailPath}
              className="font-heading font-medium underline-offset-4 hover:underline"
            >
              {product.name}
            </Link>
            <p className="text-sm text-muted-foreground">
              {variant} · {formatPrice(product.price)} each
            </p>
            {line.quantity >= line.maxQuantity && (
              <p className="text-xs text-muted-foreground">Maximum stock reached</p>
            )}
          </div>
          <p className="font-semibold tabular-nums">{formatPrice(line.lineTotal)}</p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <QuantityStepper
            size="sm"
            value={line.quantity}
            max={line.maxQuantity}
            onChange={(quantity) => updateQuantity(line.lineId, quantity)}
            itemName={product.name}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            aria-label={`Remove ${product.name} (${variant}) from cart`}
          >
            <Trash2Icon data-icon="inline-start" />
            Remove
          </Button>
        </div>
      </div>
    </li>
  )
}

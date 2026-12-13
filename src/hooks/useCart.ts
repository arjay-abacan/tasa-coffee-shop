import { useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import { quantityInCart, resolveCartLines, summarizeCart } from '@/lib/cart'
import { DEFAULT_GRIND, getOptionLabel, GRIND_OPTIONS } from '@/lib/options'
import { useCartStore } from '@/store/cartStore'
import type { AddToCartOptions, CartLine, CartSummary } from '@/types/cart'
import type { Product } from '@/types/product'

export interface CartContents {
  lines: CartLine[]
  summary: CartSummary
}

/**
 * Cart lines joined with their products, plus the totals.
 * The selector returns the stored array as is, and the join runs in useMemo,
 * because a selector that builds a new array on every call would re-render forever.
 */
export function useCartContents(): CartContents {
  const items = useCartStore((state) => state.items)

  return useMemo(() => {
    const lines = resolveCartLines(items)
    return { lines, summary: summarizeCart(lines) }
  }, [items])
}

/** Units of one product already in the cart, across all grinds. */
export function useQuantityInCart(productId: string): number {
  return useCartStore((state) => quantityInCart(state.items, productId))
}

/** Adds a product through the store and confirms it with a toast. */
export function useAddToCart(): (product: Product, options?: AddToCartOptions) => void {
  const addItem = useCartStore((state) => state.addItem)

  return useCallback(
    (product, options) => {
      const requested = options?.quantity ?? 1
      const added = addItem(product, options)

      if (added === 0) {
        toast.error(product.stock === 0 ? `${product.name} is sold out` : 'No more stock', {
          description:
            product.stock === 0
              ? 'Check back after the next roast.'
              : `All ${product.stock} in stock are already in your cart.`,
        })
        return
      }

      const grind =
        product.category === 'beans'
          ? ` · ${getOptionLabel(GRIND_OPTIONS, options?.grind ?? DEFAULT_GRIND)}`
          : ''
      const capped = added < requested ? ' (stock limit reached)' : ''

      toast.success('Added to cart', {
        description: `${added} × ${product.name}${grind}${capped}`,
      })
    },
    [addItem],
  )
}

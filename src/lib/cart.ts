import { getProductById } from '@/lib/catalog'
import type { CartItem, CartLine, CartSummary } from '@/types/cart'
import type { GrindSize, Product } from '@/types/product'

/** Orders at or above this subtotal ship free. */
export const FREE_SHIPPING_THRESHOLD = 1500
export const SHIPPING_FEE = 150

/** Each grind of the same beans is its own cart line. */
export function createLineId(productId: string, grind: GrindSize | null): string {
  return grind ? `${productId}:${grind}` : productId
}

/** Units of a product across all its cart lines, optionally leaving one line out. */
export function quantityInCart(
  items: readonly CartItem[],
  productId: string,
  excludeLineId?: string,
): number {
  return items
    .filter((item) => item.productId === productId && item.lineId !== excludeLineId)
    .reduce((sum, item) => sum + item.quantity, 0)
}

/** Most units one line can hold: stock minus what the product's other lines already use. */
export function maxQuantityForLine(
  items: readonly CartItem[],
  product: Product,
  lineId: string,
): number {
  return Math.max(0, product.stock - quantityInCart(items, product.id, lineId))
}

/** Joins cart items with their products. Items whose product no longer exists are skipped. */
export function resolveCartLines(items: readonly CartItem[]): CartLine[] {
  return items.flatMap((item) => {
    const product = getProductById(item.productId)
    if (!product) return []
    return [
      {
        ...item,
        product,
        lineTotal: product.price * item.quantity,
        maxQuantity: maxQuantityForLine(items, product, item.lineId),
      },
    ]
  })
}

export function summarizeCart(lines: readonly CartLine[]): CartSummary {
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD
  const shippingFee = subtotal === 0 || freeShipping ? 0 : SHIPPING_FEE

  return {
    itemCount,
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    amountToFreeShipping: freeShipping ? 0 : FREE_SHIPPING_THRESHOLD - subtotal,
  }
}

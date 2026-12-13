import type { GrindSize, Product } from './product'

/** What the Zustand store keeps for each line in the cart. */
export interface CartItem {
  /** productId, plus the grind for coffee beans, so each grind is its own line. */
  lineId: string
  productId: string
  /** Chosen grind for coffee beans; null for gear. */
  grind: GrindSize | null
  quantity: number
}

/** A cart item joined with its product, ready to display. */
export interface CartLine extends CartItem {
  product: Product
  lineTotal: number
  /** Most units this line can hold, given stock and the product's other lines. */
  maxQuantity: number
}

/** Totals shown in the order summary. */
export interface CartSummary {
  itemCount: number
  subtotal: number
  shippingFee: number
  total: number
  /** How much more to spend for free shipping; 0 once it applies. */
  amountToFreeShipping: number
}

export interface AddToCartOptions {
  quantity?: number
  grind?: GrindSize | null
}

export interface CartState {
  items: CartItem[]
}

export interface CartActions {
  /** Adds units up to the stock left and returns how many were actually added. */
  addItem: (product: Product, options?: AddToCartOptions) => number
  removeItem: (lineId: string) => void
  /** Sets a line's quantity, capped at stock. A quantity below 1 removes the line. */
  updateQuantity: (lineId: string, quantity: number) => void
  clearCart: () => void
}

export type CartStore = CartState & CartActions

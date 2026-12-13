import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createLineId, maxQuantityForLine, quantityInCart } from '@/lib/cart'
import { getProductById } from '@/lib/catalog'
import { DEFAULT_GRIND } from '@/lib/options'
import type { CartState, CartStore } from '@/types/cart'

export const CART_STORAGE_KEY = 'tasa-cart'

/**
 * The cart lives here, not in component state, so the header badge, the detail page
 * and the cart page all read and change the same data. It is saved to localStorage,
 * so the cart survives a page reload.
 */
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, options = {}) => {
        const { quantity = 1, grind = null } = options
        const lineGrind = product.category === 'beans' ? (grind ?? DEFAULT_GRIND) : null
        const lineId = createLineId(product.id, lineGrind)
        const { items } = get()

        const stockLeft = product.stock - quantityInCart(items, product.id)
        const added = Math.min(Math.max(0, Math.floor(quantity)), stockLeft)
        if (added <= 0) return 0

        const existing = items.find((item) => item.lineId === lineId)
        set({
          items: existing
            ? items.map((item) =>
                item.lineId === lineId ? { ...item, quantity: item.quantity + added } : item,
              )
            : [...items, { lineId, productId: product.id, grind: lineGrind, quantity: added }],
        })
        return added
      },

      removeItem: (lineId) =>
        set((state) => ({ items: state.items.filter((item) => item.lineId !== lineId) })),

      updateQuantity: (lineId, quantity) =>
        set((state) => {
          const line = state.items.find((item) => item.lineId === lineId)
          if (!line) return state

          const product = getProductById(line.productId)
          const max = product ? maxQuantityForLine(state.items, product, lineId) : line.quantity
          const next = Math.min(Math.floor(quantity), max)

          if (next < 1) {
            return { items: state.items.filter((item) => item.lineId !== lineId) }
          }
          return {
            items: state.items.map((item) =>
              item.lineId === lineId ? { ...item, quantity: next } : item,
            ),
          }
        }),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: CART_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state): CartState => ({ items: state.items }),
    },
  ),
)

/** Total units in the cart, for the header badge. Returns a number, so it never re-renders needlessly. */
export const selectItemCount = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)

import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { formatPrice, pluralize } from '@/lib/format'
import { useCartStore } from '@/store/cartStore'
import type { CartSummary } from '@/types/cart'

interface CheckoutDialogProps {
  summary: CartSummary
}

/** A demo checkout: placing the order empties the cart. No payment is taken. */
export function CheckoutDialog({ summary }: CheckoutDialogProps) {
  const clearCart = useCartStore((state) => state.clearCart)

  function handlePlaceOrder() {
    clearCart()
    toast.success('Order placed', {
      description: `Thank you! ${pluralize(summary.itemCount, 'item')}, ${formatPrice(summary.total)}. This is a demo, so nothing was charged.`,
    })
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" className="h-10 w-full">
          Checkout
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Demo checkout</DialogTitle>
          <DialogDescription>
            Tasa is a demo store, so no payment is taken. Placing the order empties your cart.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-between rounded-lg bg-muted p-3 text-sm">
          <span>{pluralize(summary.itemCount, 'item')}</span>
          <span className="font-semibold tabular-nums">{formatPrice(summary.total)}</span>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Keep shopping</Button>
          </DialogClose>
          <Button onClick={handlePlaceOrder}>Place order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

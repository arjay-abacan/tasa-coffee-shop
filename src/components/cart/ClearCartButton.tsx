import { Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { pluralize } from '@/lib/format'
import { useCartStore } from '@/store/cartStore'

interface ClearCartButtonProps {
  itemCount: number
}

export function ClearCartButton({ itemCount }: ClearCartButtonProps) {
  const clearCart = useCartStore((state) => state.clearCart)

  function handleClear() {
    clearCart()
    toast('Cart cleared')
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Trash2Icon data-icon="inline-start" />
          Clear cart
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Empty your cart?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes all {pluralize(itemCount, 'item')} from your cart.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleClear}>
            Clear cart
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

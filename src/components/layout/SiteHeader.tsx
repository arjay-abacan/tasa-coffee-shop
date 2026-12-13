import { CoffeeIcon, ShoppingCartIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { pluralize } from '@/lib/format'
import { selectItemCount, useCartStore } from '@/store/cartStore'

export function SiteHeader() {
  const itemCount = useCartStore(selectItemCount)

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 rounded-lg">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <CoffeeIcon className="size-4" aria-hidden="true" />
          </span>
          <span className="font-heading text-xl font-semibold tracking-tight">Tasa</span>
          <span className="hidden text-sm text-muted-foreground sm:inline">Coffee Supply</span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1">
          <Button variant="ghost" asChild>
            <Link to="/">Shop</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/cart" aria-label={`Cart, ${pluralize(itemCount, 'item')}`}
            >
              <ShoppingCartIcon data-icon="inline-start" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <Badge className="h-5 min-w-5 px-1.5 tabular-nums">{itemCount}</Badge>
              )}
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}

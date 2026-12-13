import { CompassIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

export function NotFoundPage() {
  return (
    <Empty className="min-h-[50vh] border">
      <title>Page not found · Tasa Coffee Supply</title>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CompassIcon />
        </EmptyMedia>
        <EmptyTitle className="text-lg">
          <h1>Page not found</h1>
        </EmptyTitle>
        <EmptyDescription>The page you are looking for does not exist.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center">
        <Button asChild>
          <Link to="/">Go to the shop</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/cart">View cart</Link>
        </Button>
      </EmptyContent>
    </Empty>
  )
}

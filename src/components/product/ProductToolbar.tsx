import { SearchIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { CATEGORY_OPTIONS, isOptionValue, SORT_OPTIONS } from '@/lib/options'
import type { ProductFilters } from '@/types/product'

interface ProductToolbarProps {
  filters: ProductFilters
  onChange: (patch: Partial<ProductFilters>) => void
}

/** Category, search and sort controls. It is controlled: values come in as props, changes go out through onChange. */
export function ProductToolbar({ filters, onChange }: ProductToolbarProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0">
        <ToggleGroup
          type="single"
          variant="outline"
          value={filters.category}
          onValueChange={(value) => {
            // Radix sends "" when the active item is clicked again; ignore it so a category stays selected.
            if (isOptionValue(CATEGORY_OPTIONS, value)) onChange({ category: value })
          }}
          aria-label="Filter by category"
        >
          {CATEGORY_OPTIONS.map((option) => (
            <ToggleGroupItem key={option.value} value={option.value} className="px-3">
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1 lg:w-72 lg:flex-none">
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder="Search origin, notes, gear…"
            aria-label="Search products"
            className="pl-8"
          />
        </div>
        <Select
          value={filters.sort}
          onValueChange={(value) => {
            if (isOptionValue(SORT_OPTIONS, value)) onChange({ sort: value })
          }}
        >
          <SelectTrigger className="w-40 shrink-0 sm:w-48" aria-label="Sort products">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

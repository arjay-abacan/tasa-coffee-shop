import { MinusIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  max: number
  min?: number
  onChange: (value: number) => void
  /** Used in the button labels, such as "Increase quantity of Sagada Highlands". */
  itemName: string
  size?: 'sm' | 'default'
  className?: string
}

export function QuantityStepper({
  value,
  max,
  min = 1,
  onChange,
  itemName,
  size = 'default',
  className,
}: QuantityStepperProps) {
  const buttonSize = size === 'sm' ? 'icon-sm' : 'icon-lg'

  return (
    <div
      role="group"
      aria-label={`Quantity of ${itemName}`}
      className={cn('inline-flex w-fit items-center rounded-lg border bg-background', className)}
    >
      <Button
        variant="ghost"
        size={buttonSize}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        aria-label={`Decrease quantity of ${itemName}`}
      >
        <MinusIcon />
      </Button>
      <output
        aria-live="polite"
        className={cn(
          'text-center font-medium tabular-nums',
          size === 'sm' ? 'w-7 text-sm' : 'w-9',
        )}
      >
        {value}
      </output>
      <Button
        variant="ghost"
        size={buttonSize}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        aria-label={`Increase quantity of ${itemName}`}
      >
        <PlusIcon />
      </Button>
    </div>
  )
}

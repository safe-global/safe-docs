import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-solid px-2.5 py-0.5 font-sans text-xs leading-5 font-medium',
  {
    variants: {
      variant: {
        default: 'border-success-border bg-accent text-brand',
        secondary: 'border-border bg-secondary text-muted-foreground',
        outline: 'border-border bg-background text-foreground',
        success: 'border-success-border bg-success-surface text-success',
        danger: 'border-danger-border bg-danger-surface text-danger',
        caution: 'border-caution-border bg-caution-surface text-caution'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge: React.FC<BadgeProps> = ({ className, variant, ...props }) => (
  <span
    data-slot='badge'
    className={cn(badgeVariants({ variant }), className)}
    {...props}
  />
)

export { Badge, badgeVariants }

import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const alertVariants = cva(
  'flex w-full flex-col gap-1 rounded-xl border border-solid px-4 py-3.5 font-sans text-[15px] leading-[1.5]',
  {
    variants: {
      variant: {
        default: 'border-border bg-secondary text-foreground',
        success: 'border-success-border bg-success-surface text-foreground',
        danger: 'border-danger-border bg-danger-surface text-foreground',
        caution: 'border-caution-border bg-caution-surface text-foreground'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)

export interface AlertProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

const Alert: React.FC<AlertProps> = ({ className, variant, ...props }) => (
  <div
    data-slot='alert'
    role='status'
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
)

const AlertTitle: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    data-slot='alert-title'
    className={cn('font-medium text-foreground', className)}
    {...props}
  />
)

const AlertDescription: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    data-slot='alert-description'
    className={cn('text-foreground/80', className)}
    {...props}
  />
)

export { Alert, AlertTitle, AlertDescription }

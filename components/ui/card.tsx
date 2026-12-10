import { cn } from '@/lib/utils'

type DivProps = React.HTMLAttributes<HTMLDivElement>

const Card: React.FC<DivProps> = ({ className, ...props }) => (
  <div
    data-slot='card'
    className={cn(
      'flex flex-col rounded-card border border-solid border-border bg-card text-card-foreground',
      className
    )}
    {...props}
  />
)

const CardHeader: React.FC<DivProps> = ({ className, ...props }) => (
  <div
    data-slot='card-header'
    className={cn('flex flex-col gap-1.5 p-5 sm:p-6', className)}
    {...props}
  />
)

const CardTitle: React.FC<DivProps> = ({ className, ...props }) => (
  <div
    data-slot='card-title'
    className={cn(
      'font-heading text-xl leading-tight font-normal tracking-[-0.02em] text-foreground',
      className
    )}
    {...props}
  />
)

const CardDescription: React.FC<DivProps> = ({ className, ...props }) => (
  <div
    data-slot='card-description'
    className={cn('text-[15px] leading-[1.5] text-muted-foreground', className)}
    {...props}
  />
)

const CardContent: React.FC<DivProps> = ({ className, ...props }) => (
  <div
    data-slot='card-content'
    className={cn('p-5 pt-0 sm:p-6 sm:pt-0', className)}
    {...props}
  />
)

const CardFooter: React.FC<DivProps> = ({ className, ...props }) => (
  <div
    data-slot='card-footer'
    className={cn('flex items-center p-5 pt-0 sm:p-6 sm:pt-0', className)}
    {...props}
  />
)

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }

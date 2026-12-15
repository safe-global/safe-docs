import { Badge, type BadgeProps } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const variantFor = (method?: string): BadgeProps['variant'] => {
  switch (method?.toUpperCase()) {
    case 'GET':
      return 'caution'
    case 'POST':
    case 'PUT':
      return 'default'
    case 'DELETE':
      return 'danger'
    default:
      return 'secondary'
  }
}

const MethodChip: React.FC<{ method?: string; className?: string }> = ({
  method,
  className
}) => (
  <Badge
    variant={variantFor(method)}
    className={cn(
      'rounded-md px-1.5 py-0 font-mono text-[11px] leading-5 font-bold',
      className
    )}
  >
    {method?.toUpperCase()}
  </Badge>
)

export default MethodChip

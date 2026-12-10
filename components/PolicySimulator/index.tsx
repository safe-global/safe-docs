import { useState } from 'react'
import { Check, CircleSlash, X } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import simulator from './simulator.json'

type Fallback = 'deny' | 'allow'
type Variant = 'success' | 'danger' | 'caution'

const VERDICTS: Record<
  string,
  { title: string; variant: Variant; icon: JSX.Element }
> = {
  executes: {
    title: 'Executes',
    variant: 'success',
    icon: <Check className='size-3.5' aria-hidden />
  },
  reverts: {
    title: 'Reverts',
    variant: 'danger',
    icon: <X className='size-3.5' aria-hidden />
  },
  unchecked: {
    title: 'Not checked',
    variant: 'caution',
    icon: <CircleSlash className='size-3.5' aria-hidden />
  }
}

const labelClass =
  'm-0 text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase'

const PolicySimulator: React.FC = () => {
  const [selected, setSelected] = useState(1)
  const [fallback, setFallback] = useState<Fallback>('deny')
  const { outcomes } = simulator.transactions.at(selected) ?? {
    outcomes: []
  }
  const outcome =
    outcomes.find(
      (item: { fallback?: string }) =>
        item.fallback === undefined || item.fallback === fallback
    ) ?? outcomes[0]
  const verdict = VERDICTS[outcome.verdict] ?? VERDICTS.reverts

  return (
    <Card className='@container mt-6 overflow-hidden shadow-card'>
      <div className='flex flex-col gap-3 border-0 border-b border-solid border-border bg-secondary p-4 @lg:flex-row @lg:items-center @lg:justify-between @lg:px-6'>
        <div className='font-heading text-lg leading-tight text-foreground'>
          {simulator.account}
        </div>
        <div className='flex items-center gap-2'>
          <span
            id='policy-simulator-fallback'
            className='text-sm text-muted-foreground'
          >
            Native token fallback
          </span>
          <Select
            value={fallback}
            onValueChange={value => {
              setFallback(value === 'allow' ? 'allow' : 'deny')
            }}
          >
            <SelectTrigger
              aria-labelledby='policy-simulator-fallback'
              className='w-[104px]'
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='deny'>Deny</SelectItem>
              <SelectItem value='allow'>Allow</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className='grid gap-6 p-4 @lg:p-6 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @2xl:gap-8'>
        <div className='flex flex-col gap-3'>
          <p className={labelClass}>Policy book</p>
          <ul className='m-0 flex list-none flex-col gap-2 p-0'>
            {simulator.policyBook.map(({ rule, contract }) => (
              <li
                key={rule}
                className='m-0 flex flex-col items-start gap-1.5 rounded-lg border border-solid border-border p-3 text-[15px] leading-[1.4]'
              >
                {rule}
                {contract !== '' && (
                  <code className='rounded-md bg-secondary px-1.5 py-0.5 font-mono text-xs break-all text-muted-foreground'>
                    {contract}
                  </code>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className='flex flex-col gap-3'>
          <p className={labelClass}>Pick a transaction</p>
          <div
            className='flex flex-col gap-2'
            role='group'
            aria-label='Example transactions'
          >
            {simulator.transactions.map(({ label }, index) => (
              <button
                key={label}
                type='button'
                aria-pressed={index === selected}
                onClick={() => {
                  setSelected(index)
                }}
                className={cn(
                  'flex min-h-11 w-full cursor-pointer items-center rounded-lg border border-solid border-border bg-background px-3.5 py-2 text-left font-sans text-[15px] leading-[1.35] text-foreground transition-colors outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  index === selected && 'border-brand bg-accent hover:bg-accent'
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <Alert variant={verdict.variant} aria-live='polite' className='mt-1'>
            <AlertTitle>
              <Badge variant={verdict.variant}>
                {verdict.icon}
                {verdict.title}
              </Badge>
            </AlertTitle>
            <AlertDescription>{outcome.reason}</AlertDescription>
          </Alert>
        </div>
      </div>

      <p className='m-0 border-0 border-t border-solid border-border px-4 py-3 text-sm text-muted-foreground @lg:px-6'>
        Illustration of the rules described on this page. Not connected to a
        Safe Account. Policy names are the audited contracts.
      </p>
    </Card>
  )
}

export default PolicySimulator

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { cn } from '@/lib/utils'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const typeLabel = (value: any): string =>
  value?.type === 'array'
    ? '[]'
    : value?.type === 'object'
      ? ''
      : Array.isArray(value?.type)
        ? value.type.join(' | ')
        : (value?.type ??
          (Array.isArray(value?.schema?.type)
            ? value.schema.type.join(' | ')
            : (value?.schema?.type ?? '')))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Property: React.FC<{ property: any; required?: boolean }> = ({
  property,
  required
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const reference =
    property.value?.type === 'object'
      ? property.value?.properties
      : property.value?.type === 'array'
        ? property.value?.items?.properties
        : null
  const refName = property?.value?.refName ?? property.value?.items?.refName
  const isExpandable = reference != null
  const description =
    property.value?.description?.split(':param obj:')?.[0] ?? ''

  const row = (
    <span className='grid w-full grid-cols-2 gap-3 py-2 pl-4 text-left'>
      <span className='flex min-w-0 flex-wrap items-center gap-x-1.5 text-xs'>
        <code className='text-sm break-all'>{property.name}</code>
        {required === true && (
          <code className='text-[10px] text-destructive'>required</code>
        )}
      </span>
      <span className='flex min-w-0 flex-col'>
        <code className='flex flex-wrap items-center gap-1 text-sm break-all'>
          {refName != null && (
            <span className='min-w-0 break-all text-brand'>{refName}</span>
          )}
          {typeLabel(property.value)}
          {isExpandable && (
            <ChevronDown
              className={cn(
                'size-3.5 shrink-0 transition-transform',
                isExpanded && 'rotate-180'
              )}
              aria-hidden
            />
          )}
        </code>
        {description !== '' && (
          <span className='text-sm leading-normal'>{description}</span>
        )}
      </span>
    </span>
  )

  return (
    <div className='text-muted-foreground'>
      {isExpandable ? (
        <button
          type='button'
          aria-expanded={isExpanded}
          onClick={() => {
            setIsExpanded(!isExpanded)
          }}
          className='block w-full cursor-pointer rounded-md border-0 bg-transparent p-0 font-sans text-inherit outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring'
        >
          {row}
        </button>
      ) : (
        row
      )}
      {isExpandable && isExpanded && (
        <div className='ml-4 border-0 border-l border-solid border-border'>
          {Object.entries(reference as Record<string, string>).map(
            ([name, value]) => (
              <Property
                key={name}
                property={{ name, value }}
                required={
                  property.value.required?.includes(name) ??
                  property.value.items?.required?.includes(name)
                }
              />
            )
          )}
        </div>
      )}
    </div>
  )
}

export default Property

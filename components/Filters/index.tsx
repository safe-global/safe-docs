import { Plus, Search, SlidersHorizontal, X } from 'lucide-react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Sheet } from '@/components/ui/sheet'

// The pieces the Supported Networks and Resource Hub pages share: a search field, a filter
// sidebar that becomes a full-screen sheet on small screens, and the chips of what is selected.

export const tagClass =
  'inline-flex h-6 items-center gap-1 rounded-md bg-secondary px-2 text-sm leading-none whitespace-nowrap text-foreground'

export const SidebarAccordion: React.FC<{
  title: string
  items: string[]
  selectedItems: string[]
  onChange: (item: string, checked: boolean) => void
}> = ({ title, items, selectedItems, onChange }) => (
  <Accordion type='single' collapsible defaultValue='filter'>
    <AccordionItem
      value='filter'
      className='border border-t-0 border-solid border-border px-4 first:border-t'
    >
      <AccordionTrigger className='text-xs tracking-[0.08em] uppercase'>
        {title}
      </AccordionTrigger>
      <AccordionContent className='pb-2'>
        <ul className='m-0 list-none p-0'>
          {items.map(item => (
            <li key={item} className='m-0'>
              <label className='flex cursor-pointer items-center justify-between gap-3 py-2 text-sm text-foreground select-none'>
                {item}
                <Checkbox
                  checked={selectedItems.includes(item)}
                  onCheckedChange={checked => {
                    onChange(item, checked === true)
                  }}
                />
              </label>
            </li>
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
)

export const SearchField: React.FC<{
  value: string
  placeholder: string
  onChange: (value: string) => void
  onReset: () => void
}> = ({ value, placeholder, onChange, onReset }) => (
  <div className='relative w-full max-w-[500px]'>
    <Search
      className='pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground'
      aria-hidden
    />
    <Input
      type='search'
      aria-label={placeholder}
      placeholder={placeholder}
      value={value}
      onChange={e => {
        onChange(e.target.value)
      }}
      className='h-14 rounded-xl bg-secondary pr-12 pl-12 [&::-webkit-search-cancel-button]:hidden'
    />
    {value.length !== 0 && (
      <button
        type='button'
        aria-label='Clear search'
        onClick={onReset}
        className='absolute top-1/2 right-3 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted-foreground outline-none hover:bg-border hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring'
      >
        <X className='size-4' aria-hidden />
      </button>
    )}
  </div>
)

export const RemovableChip: React.FC<{
  label: string
  onRemove: () => void
}> = ({ label, onRemove }) => (
  <span className={tagClass}>
    {label}
    <button
      type='button'
      aria-label={`Remove ${label}`}
      onClick={onRemove}
      className='-mr-1 flex size-5 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring'
    >
      <X className='size-3.5' aria-hidden />
    </button>
  </span>
)

// The link above the filters: "Add new network", "Suggest new resource".
export const SidebarAction: React.FC<{ href: string; label: string }> = ({
  href,
  label
}) => (
  <Button
    asChild
    variant='outline'
    className='mb-4 w-full justify-between text-xs tracking-[0.08em] uppercase'
  >
    <a href={href} target='_blank' rel='noreferrer'>
      {label}
      <Plus aria-hidden />
    </a>
  </Button>
)

// The row above the results: how many there are, a reset link, and on small screens the button
// that opens the filters.
export const ResultsBar: React.FC<{
  count: number
  hasFilters: boolean
  onReset: () => void
  onOpenFilters: () => void
}> = ({ count, hasFilters, onReset, onOpenFilters }) => (
  <div className='flex items-center justify-between gap-3'>
    <p className='m-0 text-base'>
      {count}{' '}
      <span className='text-muted-foreground'>
        result{count === 1 ? '' : 's'}
      </span>
    </p>
    {hasFilters && (
      <button
        type='button'
        onClick={onReset}
        className='cursor-pointer border-0 bg-transparent p-0 font-sans text-xs tracking-[0.08em] text-foreground uppercase outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring'
      >
        Reset all
      </button>
    )}
    <Button
      variant='outline'
      className='h-12 gap-3 lg:hidden'
      onClick={onOpenFilters}
    >
      <SlidersHorizontal aria-hidden />
      Filter
    </Button>
  </div>
)

export const FilterSheet: React.FC<{
  open: boolean
  onClose: () => void
  children: React.ReactNode
}> = ({ open, onClose, children }) => (
  <Sheet open={open} onClose={onClose} title='Filter'>
    {children}
    <span className='min-h-6 flex-1' />
    <Button size='lg' className='w-full shrink-0' onClick={onClose}>
      Show results
    </Button>
  </Sheet>
)

export const NoResults: React.FC<{ searchQuery: string }> = ({
  searchQuery
}) => (
  <div className='flex flex-col items-center py-10 text-center'>
    <Search className='size-10 text-muted-foreground' aria-hidden />
    <p className='my-4 font-heading text-xl'>
      No results found for{' '}
      {searchQuery.length !== 0 ? `"${searchQuery}"` : 'selected filters'}
    </p>
    <p className='m-0 text-muted-foreground'>Try searching something else</p>
  </div>
)

export const PageTitle: React.FC<{ children: React.ReactNode }> = ({
  children
}) => (
  <h1 className='mt-0 mb-8 text-center font-heading text-[clamp(2.125rem,1.6rem+2.2vw,2.75rem)] leading-[1.05] font-light tracking-[-0.03em] text-foreground'>
    {children}
  </h1>
)

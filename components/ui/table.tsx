import { cn } from '@/lib/utils'

// The wrapper scrolls sideways, so a wide table never pushes the page wider than the screen.
const Table: React.FC<React.TableHTMLAttributes<HTMLTableElement>> = ({
  className,
  ...props
}) => (
  <div
    data-slot='table-container'
    className='relative my-6 w-full overflow-x-auto rounded-xl border border-solid border-border bg-card'
  >
    <table
      data-slot='table'
      className={cn(
        'w-full border-collapse text-left font-sans text-[15px] leading-[1.5]',
        className
      )}
      {...props}
    />
  </div>
)

type SectionProps = React.HTMLAttributes<HTMLTableSectionElement>

const TableHeader: React.FC<SectionProps> = ({ className, ...props }) => (
  <thead
    data-slot='table-header'
    className={cn('bg-secondary', className)}
    {...props}
  />
)

const TableBody: React.FC<SectionProps> = ({ className, ...props }) => (
  <tbody
    data-slot='table-body'
    className={cn('[&_tr:last-child]:border-b-0', className)}
    {...props}
  />
)

const TableRow: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({
  className,
  ...props
}) => (
  <tr
    data-slot='table-row'
    className={cn(
      'border-0 border-b border-solid border-border transition-colors',
      className
    )}
    {...props}
  />
)

const TableHead: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>> = ({
  className,
  ...props
}) => (
  <th
    data-slot='table-head'
    className={cn(
      'px-4 py-3 text-left align-middle text-xs leading-4 font-medium tracking-[0.06em] whitespace-nowrap text-muted-foreground uppercase',
      className
    )}
    {...props}
  />
)

const TableCell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({
  className,
  ...props
}) => (
  <td
    data-slot='table-cell'
    className={cn(
      'min-w-[8rem] px-4 py-3.5 align-top text-foreground',
      className
    )}
    {...props}
  />
)

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell }

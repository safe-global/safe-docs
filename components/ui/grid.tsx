import { cn } from '@/lib/utils'

// The layout grid of the docs pages: a 12-column grid whose items change their span with the
// width of the grid itself, not of the window, so a page with a sidebar lays out correctly.

type Size = 3 | 4 | 5.6 | 5.7 | 6 | 9 | 12
type Space = 1 | 3 | 4 | 6 | 8

const XS: Partial<Record<Size, string>> = {
  6: 'col-span-6',
  12: 'col-span-12'
}
const SM: Partial<Record<Size, string>> = {
  6: '@md:col-span-6',
  12: '@md:col-span-12'
}
const MD: Partial<Record<Size, string>> = {
  3: '@2xl:col-span-3',
  4: '@2xl:col-span-4',
  5.6: '@2xl:col-span-6',
  5.7: '@2xl:col-span-6',
  6: '@2xl:col-span-6',
  9: '@2xl:col-span-9',
  12: '@2xl:col-span-12'
}
const LG: Partial<Record<Size, string>> = {
  4: '@4xl:col-span-4',
  6: '@4xl:col-span-6'
}
const GAP: Record<string, string> = {
  2: 'gap-4',
  2.5: 'gap-5'
}
const MT: Record<Space, string> = {
  1: 'mt-2',
  3: 'mt-6',
  4: 'mt-8',
  6: 'mt-12',
  8: 'mt-16'
}
const MB: Record<Space, string> = {
  1: 'mb-2',
  3: 'mb-6',
  4: 'mb-8',
  6: 'mb-12',
  8: 'mb-16'
}

export interface GridProps {
  container?: boolean
  item?: boolean
  xs?: Size
  sm?: Size
  md?: Size
  lg?: Size
  spacing?: 2 | 2.5
  /** Two columns pushed apart: a wide gap between them */
  justifyContent?: 'space-between'
  mt?: Space
  mb?: Space
  my?: Space
  className?: string
  children?: React.ReactNode
  // Accepted so that existing pages keep working; the grid needs none of them
  display?: string
  alignContent?: string
  flex?: string
}

export const Grid: React.FC<GridProps> = ({
  container = false,
  item = false,
  xs,
  sm,
  md,
  lg,
  spacing,
  justifyContent,
  mt,
  mb,
  my,
  className,
  children
}) => {
  const margins = cn(
    (mt ?? my) != null && MT[(mt ?? my) as Space],
    (mb ?? my) != null && MB[(mb ?? my) as Space]
  )
  if (container) {
    // Two elements: the outer one is what the items and the gap measure themselves against.
    return (
      <div
        data-grid-item={item ? '' : undefined}
        className={cn('@container', item && 'col-span-12 min-w-0', margins)}
      >
        <div
          className={cn(
            // A child that is not a grid item takes the full width
            'grid grid-cols-12 [&>:not([data-grid-item])]:col-span-12 [&>:not([data-grid-item])]:min-w-0',
            spacing != null ? GAP[spacing] : 'gap-0',
            justifyContent === 'space-between' && 'gap-y-6 @2xl:gap-x-10',
            className
          )}
        >
          {children}
        </div>
      </div>
    )
  }
  return (
    <div
      data-grid-item={item ? '' : undefined}
      className={cn(
        item && 'col-span-12 min-w-0',
        item && xs != null && XS[xs],
        item && sm != null && SM[sm],
        item && md != null && MD[md],
        item && lg != null && LG[lg],
        margins,
        className
      )}
    >
      {children}
    </div>
  )
}

// The centered column of the full-width pages.
export const Container: React.FC<{
  className?: string
  children?: React.ReactNode
}> = ({ className, children }) => (
  <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6', className)}>
    {children}
  </div>
)

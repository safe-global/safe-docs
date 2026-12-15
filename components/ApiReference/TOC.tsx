import Link from 'next/link'
import { useState } from 'react'

import { cn } from '@/lib/utils'
import { useCurrentTocIndex } from '../../lib/mdx'
import { useMediaQuery } from '../../lib/useMediaQuery'
import Method from './Method'

export interface Heading {
  text: string
  link: string
  children?: Heading[]
  method?: string
}

export const tocWidthMd = 230
export const tocWidthSm = 200
export const navHeight = 94

const overviewPages = new Map([
  ['safe-decoder-service', '/core-api/safe-decoder-service-overview'],
  ['safe-queue-service', '/core-api/safe-queue-service-overview']
])

const TableOfContents: React.FC<{
  headings: Heading[]
  networkName: string
  onClick?: () => void
}> = ({ headings, networkName, onClick }) => {
  const currentIndex = useCurrentTocIndex(headings, navHeight)

  return (
    <nav
      aria-label='API contents'
      className='w-full overflow-x-hidden overflow-y-auto sm:sticky sm:top-[94px] sm:h-[calc(100vh-94px-16px)] sm:pr-4'
    >
      <Link
        href={
          overviewPages.get(networkName) ??
          '/core-api/transaction-service-overview'
        }
        className='mt-4 mb-3 hidden rounded-md p-2 text-sm text-muted-foreground no-underline transition-colors hover:bg-secondary hover:text-foreground sm:block'
      >
        ← Go to API
      </Link>
      {headings.map((heading, index) => (
        <TocMenuItem {...{ heading, currentIndex, onClick }} key={index} />
      ))}
    </nav>
  )
}

export default TableOfContents

const TocMenuItem: React.FC<{
  heading: Heading
  currentIndex: string
  onClick?: () => void
}> = ({ heading, currentIndex, onClick }) => {
  const isSmOrBigger = useMediaQuery('(min-width: 640px)')
  const [isExpanded, setIsExpanded] = useState(false)
  const isCurrent =
    currentIndex === heading.link ||
    heading.children?.some(child => currentIndex === child.link) === true
  const isOpen = isSmOrBigger ? isCurrent : isExpanded

  return (
    <div>
      <a
        href={heading.link}
        aria-expanded={isOpen}
        onClick={() => {
          if (!isSmOrBigger) setIsExpanded(!isExpanded)
        }}
        className={cn(
          'block rounded-md px-2 py-3 text-sm font-bold no-underline transition-colors hover:text-brand',
          isCurrent ? 'text-foreground' : 'text-foreground/80'
        )}
      >
        {heading.text}
      </a>
      {isOpen &&
        heading.children?.map((child, index) => {
          const isActive = currentIndex === child.link
          return (
            <a
              key={index}
              href={child.link}
              {...(!isSmOrBigger && { onClick })}
              className={cn(
                'mb-1 flex items-center justify-between gap-2 rounded-md p-2 text-sm no-underline transition-colors hover:bg-secondary',
                isActive
                  ? 'bg-accent font-bold text-brand hover:bg-accent'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span className='min-w-0 text-left'>{child.text}</span>
              <Method method={child.method} />
            </a>
          )
        })}
    </div>
  )
}

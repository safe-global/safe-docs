import { useEffect, useState } from 'react'
import { useData } from 'nextra/ssg'
import { ChevronUp, Menu } from 'lucide-react'

import { Sheet } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import TOC, { type Heading } from './TOC'
import { MDXComponents, useCurrentTocIndex } from '../../lib/mdx'
import { NetworkProvider } from './Network'

const floatingButton =
  'fixed right-4 z-[1000] flex size-12 cursor-pointer items-center justify-center rounded-full border border-solid border-border bg-background text-foreground shadow-card outline-none transition-[opacity,background-color] hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring'

const ApiReference: React.FC<{ networkName: string }> = ({ networkName }) => {
  const { headings } = useData()
  const [Mdx, setMdx] = useState<React.ComponentType<{
    components: typeof MDXComponents
  }> | null>(null)
  const renderedMdx = Mdx != null ? <Mdx components={MDXComponents} /> : null
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)
  const currentIndex = useCurrentTocIndex(headings as Heading[], 100)

  useEffect(() => {
    void (async () => {
      const { default: Component } = await import(
        `./generated/${networkName}-reference.mdx`
      )
      setMdx(() => Component)
    })()
  }, [networkName])

  return (
    <>
      <div className='flex gap-4'>
        <aside className='hidden w-[200px] shrink-0 sm:block lg:w-[230px]'>
          <TOC headings={headings} networkName={networkName} />
        </aside>
        <div className='min-w-0 flex-1 pr-2'>
          <NetworkProvider networkName={networkName}>
            <button
              type='button'
              aria-label='Open API contents'
              className={cn(floatingButton, 'bottom-[60px] sm:hidden')}
              onClick={() => {
                setIsFilterDrawerOpen(true)
              }}
            >
              <Menu className='size-5' aria-hidden />
            </button>
            <button
              type='button'
              aria-label='Back to top'
              className={cn(
                floatingButton,
                'bottom-[120px] sm:bottom-[60px]',
                currentIndex !== ''
                  ? 'opacity-100'
                  : 'pointer-events-none opacity-0'
              )}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <ChevronUp className='size-5' aria-hidden />
            </button>
            {renderedMdx}
          </NetworkProvider>
        </div>
      </div>
      <Sheet
        open={isFilterDrawerOpen}
        onClose={() => {
          setIsFilterDrawerOpen(false)
        }}
        title='API Contents'
      >
        <TOC
          headings={headings}
          networkName={networkName}
          onClick={() => {
            setIsFilterDrawerOpen(false)
          }}
        />
      </Sheet>
    </>
  )
}

export default ApiReference

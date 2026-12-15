import type { PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

// The home page sections. Their text stays in the .mdx file as plain Markdown, so the Markdown
// copy of the page keeps it; these components only arrange and style it.

const eyebrowClass =
  'font-sans text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase'

// The title and lead of the page, open on the grid ground safe.global uses.
export const Hero: React.FC<PropsWithChildren> = ({ children }) => (
  <section className='safe-hero pt-8 pb-10 sm:pt-14 sm:pb-16 [&_h1]:mt-0 [&_h1]:max-w-[14ch] [&_h1]:text-[clamp(2.75rem,1.5rem+5vw,4.5rem)] [&_h1]:leading-[0.9] [&_h1]:tracking-[-0.03em] [&_h1+p]:max-w-[36rem] [&_h1+p]:font-heading [&_h1+p]:text-[clamp(1.125rem,1rem+0.4vw,1.25rem)] [&_h1+p]:leading-[1.3]'>
    <div className={cn(eyebrowClass, 'mb-5 flex items-center gap-2')}>
      <span className='size-2 rounded-[2px] bg-primary' aria-hidden />
      Safe Docs
    </div>
    {children}
  </section>
)

// Links written as a Markdown paragraph, shown as buttons: the first one is the primary action.
export const HeroActions: React.FC<PropsWithChildren> = ({ children }) => (
  <div className='mt-7 [&_a]:inline-flex [&_a]:h-11 [&_a]:items-center [&_a]:rounded-lg [&_a]:border [&_a]:border-solid [&_a]:border-black/10 [&_a]:bg-background [&_a]:px-5 [&_a]:text-base [&_a]:tracking-button [&_a]:text-foreground [&_a]:no-underline [&_a]:transition-colors [&_a:first-child]:border-primary [&_a:first-child]:bg-primary [&_a:first-child:hover]:border-primary-hover [&_a:first-child:hover]:bg-primary-hover [&_a:hover]:bg-secondary [&_p]:m-0 [&_p]:flex [&_p]:flex-wrap [&_p]:gap-3'>
    {children}
  </div>
)

// The other Safe products, written as a Markdown list of links: each item becomes a tile that
// leads to its page on safe.global.
export const ProductFamily: React.FC<PropsWithChildren> = ({ children }) => (
  <div className='@container mt-6 [&_li]:m-0 [&_li]:rounded-2xl [&_li]:border [&_li]:border-solid [&_li]:border-border [&_li]:bg-card [&_li]:p-5 [&_li]:text-[15px] [&_li]:leading-[1.45] [&_li]:text-muted-foreground [&_li]:transition-shadow [&_li:hover]:shadow-card [&_li_a]:mb-1 [&_li_a]:block [&_li_a]:font-heading [&_li_a]:text-xl [&_li_a]:tracking-[-0.02em] [&_li_a]:text-foreground [&_li_a]:no-underline [&_li_a:hover]:text-brand [&_ul]:m-0 [&_ul]:grid [&_ul]:list-none [&_ul]:gap-3 [&_ul]:p-0 @md:[&_ul]:grid-cols-2 @3xl:[&_ul]:grid-cols-3'>
    {children}
  </div>
)

// The closing call to action, as on safe.global: a heading, a line and two buttons.
export const Closing: React.FC<PropsWithChildren> = ({ children }) => (
  <section className='mt-16 rounded-card bg-secondary px-6 py-10 sm:px-12 sm:py-14 [&_h2]:mt-0 [&_h2]:max-w-[14ch] [&_h2]:text-[clamp(2rem,1.4rem+2.6vw,3rem)] [&_h2]:leading-[1.05] [&_h2]:tracking-[-0.02em] [&_h2+p]:max-w-[26rem] [&_h2+p]:text-muted-foreground'>
    {children}
  </section>
)

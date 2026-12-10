import type { PropsWithChildren } from 'react'

import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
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

// Lays the product cards side by side when the content column is wide enough.
export const Products: React.FC<PropsWithChildren> = ({ children }) => (
  <div className='@container mt-6'>
    <div className='grid gap-5 @2xl:grid-cols-2'>{children}</div>
  </div>
)

// One product. Its children are Markdown: a heading, a paragraph, a list of links and a closing
// link, which reads as the card's call to action.
export const ProductCard: React.FC<
  PropsWithChildren<{ eyebrow: string; audience: string; icon: JSX.Element }>
> = ({ eyebrow, audience, icon, children }) => (
  <Card className='h-full border-2 border-transparent p-5 shadow-card sm:p-8 [&_h3]:mt-2 [&_h3]:text-[1.75rem] [&_h3]:leading-[1.1] [&_h3]:font-light [&_h3]:tracking-[-0.02em] [&_li]:my-0 [&_li]:border-0 [&_li]:border-t [&_li]:border-solid [&_li]:border-border [&_li]:py-3 [&_li]:text-[15px] [&_li]:leading-[1.45] [&_li]:text-muted-foreground [&_li_a]:font-medium [&_li_a]:text-foreground [&_li_a]:no-underline [&_li_a:hover]:text-brand [&_ul]:mt-5 [&_ul]:ml-0 [&_ul]:list-none [&_ul]:p-0 [&>p]:mt-3 [&>p]:text-[15px] [&>p]:leading-[1.55] [&>p]:text-muted-foreground [&>p:last-child]:mt-auto [&>p:last-child]:border-0 [&>p:last-child]:border-t [&>p:last-child]:border-solid [&>p:last-child]:border-border [&>p:last-child]:pt-4 [&>p:last-child_a]:font-medium [&>p:last-child_a]:text-brand [&>p:last-child_a]:no-underline [&>p:last-child_a:hover]:underline'>
    <div className='flex items-center justify-between gap-3'>
      <div className='flex size-12 items-center justify-center rounded-xl bg-accent text-brand [&_svg]:size-7'>
        {icon}
      </div>
      <div className='flex flex-wrap items-center justify-end gap-2'>
        <Badge variant='secondary'>{audience}</Badge>
      </div>
    </div>
    <div className={cn(eyebrowClass, 'mt-6')}>{eyebrow}</div>
    {children}
  </Card>
)

const Block: React.FC<{
  label: string
  title: string
  parts: Array<{ name: string; note: string }>
}> = ({ label, title, parts }) => (
  <Card className='gap-4 p-5 shadow-card sm:p-6'>
    <div className='flex flex-col gap-1'>
      <span className={eyebrowClass}>{label}</span>
      <span className='font-heading text-2xl leading-tight font-light tracking-[-0.02em]'>
        {title}
      </span>
    </div>
    <div className='grid gap-2 @md:grid-cols-2'>
      {parts.map(({ name, note }) => (
        <div
          key={name}
          className='flex flex-col gap-0.5 rounded-lg bg-secondary px-3.5 py-3'
        >
          <span className='text-[15px] font-medium text-foreground'>
            {name}
          </span>
          <span className='text-[13px] leading-[1.35] text-muted-foreground'>
            {note}
          </span>
        </div>
      ))}
    </div>
  </Card>
)

// How the two products sit on the Safe Smart Account. The table under it in the page says the
// same thing in text.
export const PlatformDiagram: React.FC = () => (
  <figure className='@container m-0 mt-6'>
    <div className='grid gap-4 @2xl:grid-cols-2'>
      <Block
        label='For teams'
        title='Safe PRO'
        parts={[
          { name: 'Workspace', note: 'Members, roles, accounts. Offchain.' },
          { name: 'Policies', note: 'Rules the account enforces. Onchain.' }
        ]}
      />
      <Block
        label='For developers'
        title='Safe Platform'
        parts={[
          { name: 'SDK', note: 'Create accounts, build transactions.' },
          { name: 'API', note: 'Propose, confirm, read state.' }
        ]}
      />
    </div>
    <div
      className='flex items-center gap-3 py-3 text-xs tracking-[0.08em] text-muted-foreground uppercase'
      aria-hidden
    >
      <span className='h-px flex-1 bg-border' />
      both run on
      <span className='h-px flex-1 bg-border' />
    </div>
    <div className='flex flex-col gap-4 rounded-card bg-foreground p-5 text-background sm:p-6 @2xl:flex-row @2xl:items-center @2xl:justify-between'>
      <div className='flex flex-col gap-1'>
        <span className='text-xs font-medium tracking-[0.08em] text-primary uppercase'>
          Onchain foundation
        </span>
        <span className='font-heading text-2xl leading-tight font-light tracking-[-0.02em]'>
          Safe Smart Account
        </span>
        <span className='text-[15px] leading-[1.45] text-background/70'>
          Audited, open-source contracts. Nothing above can bypass them.
        </span>
      </div>
      <div className='flex flex-wrap gap-2'>
        {['Signers', 'Threshold', 'Modules', 'Guards'].map(name => (
          <span
            key={name}
            className='rounded-full border border-solid border-white/20 px-3 py-1 text-sm text-background'
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  </figure>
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

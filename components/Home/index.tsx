import type { PropsWithChildren } from 'react'

// The home page sections. Their text stays in the .mdx file as plain Markdown, so the Markdown
// copy of the page keeps it; these components only arrange and style it.

// The title and lead of the page, open on the grid ground safe.global uses.
export const Hero: React.FC<PropsWithChildren> = ({ children }) => (
  <section className='safe-hero pt-8 pb-10 sm:pt-14 sm:pb-16 [&_h1]:mt-0 [&_h1]:max-w-[14ch] [&_h1]:text-[clamp(2.75rem,1.5rem+5vw,4.5rem)] [&_h1]:leading-[0.9] [&_h1]:tracking-[-0.03em] [&_h1+p]:max-w-[36rem] [&_h1+p]:font-heading [&_h1+p]:text-[clamp(1.125rem,1rem+0.4vw,1.25rem)] [&_h1+p]:leading-[1.3]'>
    {children}
  </section>
)

// Links written as a Markdown paragraph, shown as buttons: the first one is the primary action.
export const HeroActions: React.FC<PropsWithChildren> = ({ children }) => (
  <div className='mt-7 [&_a]:inline-flex [&_a]:h-11 [&_a]:items-center [&_a]:rounded-lg [&_a]:border [&_a]:border-solid [&_a]:border-black/10 [&_a]:bg-background [&_a]:px-5 [&_a]:text-base [&_a]:tracking-button [&_a]:text-foreground [&_a]:no-underline [&_a]:transition-colors [&_a:first-child]:border-primary [&_a:first-child]:bg-primary [&_a:first-child:hover]:border-primary-hover [&_a:first-child:hover]:bg-primary-hover [&_a:hover]:bg-secondary [&_p]:m-0 [&_p]:flex [&_p]:flex-wrap [&_p]:gap-3'>
    {children}
  </div>
)

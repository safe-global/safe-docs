import NextLink from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

import { Card, CardDescription, CardTitle } from '@/components/ui/card'

const CustomCard: React.FC<{
  title: string
  description: string
  url: string
  icon?: JSX.Element
  newTab?: boolean
}> = ({ title, description, url, icon, newTab }) => (
  <NextLink
    href={url}
    target={newTab === null || newTab === undefined ? '_blank' : ''}
    rel='noreferrer'
    className='group block h-full w-full rounded-card no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
  >
    <Card className='relative h-full gap-5 border-2 border-transparent p-5 shadow-card transition-[border-color,box-shadow] duration-200 group-hover:border-primary sm:p-6'>
      {icon != null && (
        <div className='flex size-14 items-center justify-center rounded-xl bg-accent text-brand [&_svg]:size-8'>
          {icon}
        </div>
      )}
      {url !== '' && url !== null && (
        <ArrowUpRight
          aria-hidden
          className='absolute top-5 right-5 size-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand sm:top-6 sm:right-6'
        />
      )}
      <div className={cn('flex flex-col gap-2', icon == null && 'pr-8')}>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </div>
    </Card>
  </NextLink>
)

export default CustomCard

import { useState } from 'react'
import NextLink from 'next/link'

import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import capabilities from './capabilities.json'

const AREAS = ['All', 'Workspace', 'Policies']

const linkClass =
  'font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand'

const Enforced: React.FC<{ value: string }> = ({ value }) => (
  <Badge variant={value.startsWith('Onchain') ? 'success' : 'secondary'}>
    {value}
  </Badge>
)

const CapabilityTable: React.FC = () => {
  const [area, setArea] = useState(AREAS[0])
  const rows = capabilities.filter(
    capability => area === AREAS[0] || capability.area === area
  )

  return (
    <div className='@container mt-6 flex flex-col gap-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <ToggleGroup
          type='single'
          value={area}
          aria-label='Filter capabilities'
          onValueChange={value => {
            if (value !== '') setArea(value)
          }}
        >
          {AREAS.map(name => (
            <ToggleGroupItem key={name} value={name}>
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <span className='text-sm text-muted-foreground' aria-live='polite'>
          {rows.length} capabilities
        </span>
      </div>

      {/* Wide content column: a table */}
      <div className='hidden @2xl:block'>
        <Table className='[&_td]:min-w-0'>
          <TableHeader>
            <TableRow>
              <TableHead>Capability</TableHead>
              <TableHead>What it does</TableHead>
              <TableHead>Enforced</TableHead>
              <TableHead>Plan</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(capability => (
              <TableRow key={capability.name}>
                <TableCell className='w-[24%]'>
                  <NextLink href={capability.link} className={linkClass}>
                    {capability.name}
                  </NextLink>
                  <span className='mt-1 block text-xs text-muted-foreground'>
                    {capability.area}
                  </span>
                </TableCell>
                <TableCell className='text-foreground/80'>
                  {capability.description}
                </TableCell>
                <TableCell className='w-[1%] whitespace-nowrap'>
                  <Enforced value={capability.enforced} />
                </TableCell>
                <TableCell className='w-[18%] text-sm text-muted-foreground'>
                  {capability.plan}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Narrow content column: one card per capability, so nothing scrolls sideways */}
      <ul className='m-0 flex list-none flex-col gap-3 p-0 @2xl:hidden'>
        {rows.map(capability => (
          <li key={capability.name} className='m-0'>
            <Card className='gap-3 p-4'>
              <div className='flex flex-col gap-1'>
                <span className='text-xs tracking-[0.06em] text-muted-foreground uppercase'>
                  {capability.area}
                </span>
                <NextLink
                  href={capability.link}
                  className={`${linkClass} text-base`}
                >
                  {capability.name}
                </NextLink>
              </div>
              <p className='m-0 text-[15px] leading-[1.5] text-foreground/80'>
                {capability.description}
              </p>
              <div className='flex flex-wrap items-center gap-2'>
                <Enforced value={capability.enforced} />
                <Badge variant='outline'>{capability.plan}</Badge>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CapabilityTable

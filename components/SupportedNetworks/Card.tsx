import React from 'react'
import Img from 'next/image'
import { ChevronsUpDown } from 'lucide-react'
import { capitalize } from 'lodash'
import { useRouter } from 'next/router'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { tagClass } from '../Filters'
import { getFilters, type Network } from './Networks'
import txServiceNetworks from '../ApiReference/tx-service-networks.json'
import { apiServices } from './utils'

const Tag: React.FC<{ label: string; selected: boolean }> = ({
  label,
  selected
}) => (
  <span
    className={cn(tagClass, selected && 'bg-primary text-primary-foreground')}
  >
    {label}
  </span>
)

const NetworkCard = (network: Network): JSX.Element => {
  const { query, push } = useRouter()

  const selectedVersions = getFilters(query, 'version')
  const selectedServices = getFilters(query, 'service')
  const selectedModules = getFilters(query, 'module')

  const versions = network.smartAccounts
    .map(contract => contract.version)
    .filter((v, i, a) => a.indexOf(v) === i)
    .reverse()

  const modules = network.modules
    .map(m => m.moduleName?.split('-').map(capitalize).join(' '))
    .filter((v, i, a) => a.indexOf(v) === i) as string[]

  const services = txServiceNetworks
    .map(n => n.chainId)
    .includes(network.chainId)
    ? apiServices(network.chainId.toString()).map(s => s.name)
    : []

  const features = [...modules, ...services]
  const expand = (scroll: boolean): void => {
    void push({ query: { ...query, expand: network.chainId } }, undefined, {
      scroll
    })
  }

  return (
    <Card
      className='h-full cursor-pointer items-center gap-0 p-6 transition-colors hover:border-brand'
      onClick={() => {
        expand(false)
      }}
    >
      <div className='min-h-10'>
        <Img
          className='rounded-full'
          width={32}
          height={32}
          alt=''
          src={network.iconUrl}
        />
      </div>
      <p className='mt-4 mb-0 text-center text-base font-bold text-foreground'>
        {network.name}
      </p>
      <p className='mt-0 mb-1 text-sm text-muted-foreground'>
        Chain ID: {network.chainId}
      </p>

      <div className='w-full'>
        <p className='my-2 text-base text-foreground'>Smart Accounts</p>
        <div className='flex flex-wrap gap-2'>
          {versions.map(version => (
            <Tag
              key={version}
              label={version}
              selected={selectedVersions.includes(version)}
            />
          ))}
        </div>
      </div>
      {features.length > 0 && (
        <div className='w-full'>
          <p className='mt-4 mb-2 text-base text-foreground'>Features</p>
          <div className='flex flex-wrap gap-2'>
            {features.map(feature => (
              <Tag
                key={feature}
                label={feature}
                selected={
                  selectedServices.includes(feature) ||
                  selectedModules.includes(feature)
                }
              />
            ))}
          </div>
        </div>
      )}
      <Button
        variant='ghost'
        className='mt-auto w-full text-brand'
        aria-label={`Show details for ${network.name}`}
        onClick={event => {
          event.stopPropagation()
          expand(true)
        }}
      >
        <ChevronsUpDown aria-hidden />
      </Button>
    </Card>
  )
}

export default NetworkCard

import React from 'react'
import Img from 'next/image'
import { capitalize } from 'lodash'
import { ExternalLink, X } from 'lucide-react'
import { Link } from 'nextra-theme-docs'
import { useRouter } from 'next/router'
import { CopyToClipboard } from 'nextra/components'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { tagClass } from '../Filters'
import { type Contract, networks, type Network } from './Networks'
import { apiServices, curatedBlockExplorers } from './utils'
import txServiceNetworks from '../ApiReference/tx-service-networks.json'

const sectionTitle =
  'mt-6 mb-3 font-heading text-xl font-normal tracking-[-0.01em] text-foreground'

const NetworkModal: React.FC<{
  versions: string[]
}> = ({ versions }) => {
  const { query, push } = useRouter()
  const { expand: _expand, ...rest } = query

  const network = networks.find(
    network => network?.chainId === parseInt(query.expand as string)
  )

  const moduleTypes = network?.modules
    .map(m => m.moduleName?.split('-').map(capitalize).join(' '))
    .filter((v, i, a) => a.indexOf(v) === i)

  // Compute hasBlockExplorer once with safety check for empty explorers array
  const hasBlockExplorer =
    (network?.explorers?.length ?? 0) > 0 &&
    curatedBlockExplorers.includes(network?.explorers?.[0]?.url ?? '')

  const accountVersions = versions.filter(v =>
    network?.smartAccounts.map(c => c.version).includes(v)
  )

  return (
    <Card className='relative gap-0 p-5 sm:p-10'>
      <Button
        variant='ghost'
        size='icon'
        aria-label='Close'
        className='absolute top-3 right-3'
        onClick={() => {
          void push({ query: { ...rest } }, undefined, { scroll: false })
        }}
      >
        <X aria-hidden />
      </Button>
      <div className='flex justify-center'>
        <Img
          className='rounded-full'
          width={48}
          height={48}
          alt=''
          src={network?.iconUrl ?? '/unknown-logo.png'}
        />
      </div>
      <p className='mt-4 mb-0 text-center text-base font-bold text-foreground'>
        {network?.name}
      </p>
      <p className='mt-0 mb-4 text-center text-sm text-muted-foreground'>
        Chain ID: {network?.chainId}
      </p>
      {txServiceNetworks
        .map(n => n.chainId)
        .includes(network?.chainId ?? 0) && (
        <>
          <h2 className={sectionTitle}>Services</h2>
          <div className='flex flex-wrap gap-2'>
            {apiServices(network?.chainId.toString() ?? '0').map(s => (
              <a
                key={s.name}
                target='_blank'
                rel='noreferrer noopener'
                href={s.link}
                className={`${tagClass} no-underline transition-colors hover:bg-accent hover:text-brand`}
              >
                {s.name}
                <ExternalLink className='size-3.5' aria-hidden />
              </a>
            ))}
          </div>
        </>
      )}
      <h2 className={sectionTitle}>Smart Account</h2>
      <Accordion
        type='multiple'
        defaultValue={accountVersions.slice(0, 1)}
        className='rounded-xl border border-solid border-border px-4'
      >
        {accountVersions.map(version => (
          <AccordionItem
            key={version}
            value={version}
            className='last:border-b-0'
          >
            <AccordionTrigger>{version}</AccordionTrigger>
            <AccordionContent className='overflow-x-auto'>
              <ul className='m-0 list-none p-0'>
                {network?.smartAccounts
                  .filter(c => c.version === version)
                  .map((contract, idx) => (
                    <ContractAddress
                      key={contract.name + idx}
                      contract={contract}
                      hasBlockExplorer={hasBlockExplorer}
                      network={network}
                    />
                  ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {moduleTypes?.length != null && moduleTypes.length > 0 && (
        <>
          <h2 className={sectionTitle}>Modules</h2>
          <Accordion
            type='multiple'
            defaultValue={(moduleTypes as string[]).slice(0, 1)}
            className='rounded-xl border border-solid border-border px-4'
          >
            {(moduleTypes as string[]).map((type, idx) => {
              const moduleVersions = network?.modules
                .filter(
                  m =>
                    m.moduleName?.split('-').map(capitalize).join(' ') === type
                )
                .map(m => m.version)
                .filter((v, i, a) => a.indexOf(v) === i)
              return (
                <AccordionItem
                  key={type}
                  value={type}
                  className='last:border-b-0'
                >
                  <AccordionTrigger>{type}</AccordionTrigger>
                  <AccordionContent className='overflow-x-auto'>
                    {moduleVersions?.reverse().map(version => (
                      <div key={version}>
                        <p className='mt-2 mb-1 text-xs tracking-[0.08em] text-muted-foreground uppercase'>
                          {version}
                        </p>
                        <ul className='m-0 list-none p-0'>
                          {network?.modules
                            .filter(
                              m =>
                                m.moduleName
                                  ?.split('-')
                                  .map(capitalize)
                                  .join(' ') === type && m.version === version
                            )
                            .map(contract => (
                              <ContractAddress
                                key={contract.name + idx}
                                contract={contract}
                                hasBlockExplorer={hasBlockExplorer}
                                network={network}
                              />
                            ))}
                        </ul>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </>
      )}
    </Card>
  )
}

export const SplitAddress: React.FC<{ address: string }> = ({ address }) => {
  return (
    <span style={{ marginLeft: '4px' }}>
      {address}
      <CopyToClipboard getValue={() => address} style={{ marginLeft: '8px' }} />
    </span>
  )
}

const ContractAddress: React.FC<{
  contract: Contract
  hasBlockExplorer: boolean
  network: Network
}> = ({ contract, network, hasBlockExplorer }) => (
  <li className='mb-2 text-sm break-all' key={contract.name}>
    <code>{contract.name}.sol</code>:{' '}
    <span className='break-all'>
      {(contract.address?.length ?? 0) > 0 ? (
        hasBlockExplorer ? (
          <>
            <Link
              target='_blank'
              rel='noreferrer noopener'
              href={network?.explorers[0].url + '/address/' + contract.address}
              style={{
                marginRight: '8px',
                marginLeft: '4px',
                marginBottom: '4px'
              }}
            >
              {contract.address ?? ''}
            </Link>
            <CopyToClipboard getValue={() => contract.address ?? ''} />
          </>
        ) : (
          <SplitAddress address={contract.address ?? ''} />
        )
      ) : (
        contract.addresses?.map((a: [string, string]) =>
          hasBlockExplorer ? (
            <li key={a[1]} style={{ marginLeft: '12px' }}>
              {a[0].slice(0, -1)}:{' '}
              <Link
                target='_blank'
                rel='noreferrer noopener'
                href={network?.explorers[0].url + '/address/' + a[1]}
              >
                {a[1]}
              </Link>
              <CopyToClipboard getValue={() => a[1]} />
            </li>
          ) : (
            <li key={a[1]} style={{ marginLeft: '12px' }}>
              {a[0].slice(0, -1)}: {<SplitAddress address={a[1]} />}
            </li>
          )
        )
      )}
    </span>
  </li>
)

export default NetworkModal

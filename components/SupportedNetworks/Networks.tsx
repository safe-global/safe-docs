import React, { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import type { NextRouter } from 'next/router'
import { capitalize } from 'lodash'
import { sendGAEvent } from '@next/third-parties/google'

import { Container } from '@/components/ui/grid'
import {
  FilterSheet,
  NoResults,
  PageTitle,
  RemovableChip,
  ResultsBar,
  SearchField,
  SidebarAccordion,
  SidebarAction
} from '../Filters'
import NetworkCard from './Card'
import NetworkModal from './NetworkModal'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { useNetworksSearch } from './useNetworksSearch'
import { apiServices, deprecatedNetworks } from './utils'
import deployments from './networks.json'
import txServiceNetworks from '../ApiReference/tx-service-networks.json'

export const networks = deployments.filter(
  network => !deprecatedNetworks.includes(network.chainId)
) as Network[]

const modules = deployments
  .map(network =>
    network.modules.map(m => m.moduleName?.split('-').map(capitalize).join(' '))
  )
  .flat(2)
  .filter((v, i, a) => a.indexOf(v) === i)

const versions = networks
  .map(network => network.smartAccounts.map(c => c.version))
  .flat(2)
  .filter((v, i, a) => a.indexOf(v) === i)
  .reverse()

export interface Contract {
  name: string
  version: string
  address?: string
  addresses?: Array<[string, string]>
  chainId: string
  chainName: string
  blockExplorerUrl: string
  moduleName?: string
}

export interface Network {
  name: string
  chainId: number
  shortName: string
  iconUrl: string
  icon?: string
  smartAccounts: Contract[]
  modules: Contract[]
  explorers: Array<{ url: string }>
}

const isMatch = (
  all: string[],
  selected: string[],
  strict?: boolean
): boolean => {
  // No selection means no filter applied
  if (selected.length === 0) {
    return true
  }

  return selected[strict === true ? 'every' : 'some'](item => {
    return all.includes(item)
  })
}

export const _getFilteredNetworks = ({
  networks,
  selectedVersions,
  selectedServices,
  selectedModules
}: {
  networks: Network[]
  selectedVersions: string[]
  selectedServices: string[]
  selectedModules: string[]
}): Network[] =>
  networks.filter(
    network =>
      isMatch(
        network.smartAccounts.map(c => c.version).flat(),
        selectedVersions,
        true
      ) &&
      isMatch(
        txServiceNetworks.map(n => n.chainId).includes(network.chainId)
          ? apiServices(network.chainId.toString()).map(s => s.name)
          : [],
        selectedServices,
        true
      ) &&
      isMatch(
        network.modules
          .map(m => m.moduleName?.split('-').map(capitalize).join(' '))
          .filter((v, i, a) => a.indexOf(v) === i) as string[],
        selectedModules,
        true
      )
  )

const PAGE_LENGTH = 12

const getPage = (query: NextRouter['query']): number => {
  const page = Array.isArray(query.page) ? query.page[0] : query.page

  return parseInt(page ?? '1')
}

export const getFilters = (
  query: NextRouter['query'],
  filter: string
): string[] => {
  const filters = Array.isArray(query[filter])
    ? query[filter]
    : ([query[filter] ?? ''] as string[])

  return (
    filters?.map(f => decodeURIComponent(f)).filter(f => f.length !== 0) ?? []
  )
}

const getSearchQuery = (query: NextRouter['query']): string => {
  const searchQuery = Array.isArray(query.search)
    ? query.search[0]
    : query.search
  return decodeURIComponent(searchQuery ?? '')
}

const SupportedNetworks: React.FC = () => {
  const { query, push } = useRouter()
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)
  const isSmOrHigher = useMediaQuery('(min-width: 640px)')

  const searchQuery = getSearchQuery(query)
  const selectedVersions = getFilters(query, 'version')
  const selectedServices = getFilters(query, 'service')
  const selectedModules = getFilters(query, 'module')

  const setSelectedFilter = (filters: string[], filterName: string): void => {
    void push(
      {
        query: {
          ...query,
          [filterName]: filters
        }
      },
      undefined,
      { shallow: true }
    )
  }

  const page = getPage(query)

  const onResetSearch = (): void => {
    void push(
      {
        query: {
          ...Object.fromEntries(
            Object.entries(query).filter(([key]) => key !== 'search')
          )
        }
      },
      undefined,
      { shallow: true }
    )
  }

  const onResetFilters = (): void => {
    void push(
      {
        query: {
          ...Object.fromEntries(
            Object.entries(query).filter(
              ([key]) =>
                key !== 'version' && key !== 'service' && key !== 'module'
            )
          )
        }
      },
      undefined,
      { shallow: true }
    )
  }

  const onSelect = (prev: string[], filterName: string) => {
    return (property: string, checked: boolean) => {
      if (checked) {
        setSelectedFilter(prev.concat(property), filterName)
        sendGAEvent('event', 'supported_networks_filter', {
          event_label: property,
          filter_name: filterName
        })
      } else {
        setSelectedFilter(
          prev.filter(item => item !== property),
          filterName
        )
      }
    }
  }

  const onSelectVersion = onSelect(selectedVersions, 'version')
  const onSelectService = onSelect(selectedServices, 'service')
  const onSelectModule = onSelect(selectedModules, 'module')

  const noFilters = useMemo(
    () =>
      selectedServices.length === 0 &&
      selectedVersions.length === 0 &&
      selectedModules.length === 0,

    [selectedServices, selectedVersions, selectedModules]
  )

  // Type filtered results
  const filteredResources = useMemo(() => {
    if (noFilters) {
      return networks
    }

    return _getFilteredNetworks({
      networks,
      selectedVersions,
      selectedServices,
      selectedModules
    })
  }, [noFilters, selectedServices, selectedVersions, selectedModules])

  // Search results
  const searchResults = useNetworksSearch(filteredResources, searchQuery)

  // Paginated filtered/search-based results
  const visibleResults = searchResults.slice(0, PAGE_LENGTH * page)

  const sidebar = (
    <>
      <SidebarAction
        href='/core-api/safe-installation-overview'
        label='Add new network'
      />
      <SidebarAccordion
        title='Version'
        items={versions}
        selectedItems={selectedVersions}
        onChange={onSelectVersion}
      />
      <SidebarAccordion
        title='Services'
        items={apiServices('1').map(s => s.name)}
        selectedItems={selectedServices}
        onChange={onSelectService}
      />
      <SidebarAccordion
        title='Modules'
        items={modules}
        selectedItems={selectedModules}
        onChange={onSelectModule}
      />
    </>
  )

  const handleScroll = (): void => {
    const position = window.scrollY
    setScrollPosition(position)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (
      scrollPosition > page * (isSmOrHigher ? 1800 : 3000) &&
      visibleResults.length < searchResults.length
    ) {
      void push({ query: { ...query, page: page + 1 } }, undefined, {
        scroll: false
      })
    }
  }, [
    scrollPosition,
    push,
    visibleResults.length,
    searchResults.length,
    query,
    page,
    isSmOrHigher
  ])

  return (
    <Container>
      <NextLink
        href='https://docs.safefoundation.org/smart-account/overview'
        target='_blank'
        rel='noreferrer noopener'
        className='mt-4 inline-block text-sm text-muted-foreground no-underline transition-colors hover:text-foreground'
      >
        Go to the Safe Smart Account docs ↗
      </NextLink>
      <div className='mt-8 mb-12 flex flex-col items-center sm:mb-16'>
        <PageTitle>Supported Networks</PageTitle>
        <SearchField
          value={searchQuery}
          placeholder='Search by network name, chain ID, or contract address'
          onChange={value => {
            if (value.length === 0) onResetSearch()
            else setSelectedFilter([value], 'search')
          }}
          onReset={onResetSearch}
        />
      </div>

      <div className='grid gap-x-[30px] gap-y-4 lg:grid-cols-4'>
        <ResultsBar
          count={searchResults.length}
          hasFilters={!noFilters}
          onReset={onResetFilters}
          onOpenFilters={() => {
            setIsFilterDrawerOpen(true)
          }}
        />

        <div className='flex flex-wrap items-center gap-2 lg:col-span-3'>
          {selectedVersions.map(version => (
            <RemovableChip
              key={version}
              label={version}
              onRemove={() => {
                onSelectVersion(version, false)
              }}
            />
          ))}
          {selectedServices.map(service => (
            <RemovableChip
              key={service}
              label={service}
              onRemove={() => {
                onSelectService(service, false)
              }}
            />
          ))}
          {selectedModules.map(module => (
            <RemovableChip
              key={module}
              label={module}
              onRemove={() => {
                onSelectModule(module, false)
              }}
            />
          ))}
        </div>

        <aside className='hidden lg:block'>{sidebar}</aside>

        <div className='mb-12 min-w-0 lg:col-span-3'>
          {query.expand !== undefined ? (
            <NetworkModal versions={versions} />
          ) : visibleResults.length > 0 ? (
            <div className='grid gap-4 sm:grid-cols-2 md:gap-[30px]'>
              {visibleResults.map((network, idx) => (
                <NetworkCard key={network.name + idx} {...network} />
              ))}
            </div>
          ) : (
            <NoResults searchQuery={searchQuery} />
          )}
        </div>
      </div>

      <FilterSheet
        open={isFilterDrawerOpen}
        onClose={() => {
          setIsFilterDrawerOpen(false)
        }}
      >
        {sidebar}
      </FilterSheet>
    </Container>
  )
}

export default SupportedNetworks

import { Fragment, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import type { NextRouter } from 'next/router'
import { sendGAEvent } from '@next/third-parties/google'

import { Button } from '@/components/ui/button'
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
import { useResourceSearch } from './useResourceSearch'
import { ProjectCard } from './Card'
import companyResources from './company-resources.json'
import communityResources from './community-resources.json'

export const uploadResourceUrl =
  'https://github.com/safe-global/safe-docs/issues/new?assignees=&labels=resource-hub&projects=&template=resource-hub-submission.yml&title=%5BResource+Hub%5D+'

const resources = [
  ...communityResources.map(r => ({ ...r, origin: 'Community' })),
  ...companyResources.map(r => ({ ...r, origin: 'Safe Team' }))
]

export interface KnowledgeResource {
  url: string
  name: string
  type: string
  date: string
  origin: string
  description: string
  tags: string[]
  image?: string
}

const getUniqueStrings = (entries: string[]): string[] => {
  const uniqueEntries = new Set(entries)
  return Array.from(uniqueEntries).sort()
}

const isMatch = (all: string[], selected: string[]): boolean => {
  // No selection means no filter applied
  if (selected.length === 0) {
    return true
  }

  return selected.some(item => {
    return all.includes(item)
  })
}

const isStrictMatch = (all: string[], selected: string[]): boolean => {
  // No selection means no filter applied
  if (selected.length === 0) {
    return true
  }

  return selected.every(item => {
    return all.includes(item)
  })
}

export const _getFilteredResources = ({
  resources,
  selectedTypes,
  selectedSources,
  selectedTags
}: {
  resources: KnowledgeResource[]
  selectedTypes: string[]
  selectedSources: string[]
  selectedTags: string[]
}): KnowledgeResource[] =>
  resources.filter(
    resource =>
      isMatch([resource.type], selectedTypes) &&
      isMatch([resource.origin], selectedSources) &&
      isStrictMatch(resource.tags, selectedTags)
  )

const SpecificTypeFilter = ({
  category,
  onClick
}: {
  category: KnowledgeResource['type']
  onClick: (category: KnowledgeResource['type']) => void
}): JSX.Element => {
  return (
    <button
      type='button'
      className='cursor-pointer border-0 bg-transparent p-0 font-sans text-base text-foreground underline decoration-foreground/30 underline-offset-4 outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring'
      onClick={() => {
        onClick(category)
      }}
    >
      {category}
    </button>
  )
}

const PAGE_LENGTH = 12

const getPage = (query: NextRouter['query']): number => {
  const page = Array.isArray(query.page) ? query.page[0] : query.page

  return parseInt(page ?? '1')
}

const getFilters = (query: NextRouter['query'], filter: string): string[] => {
  const filters = Array.isArray(query[filter])
    ? query[filter]
    : ([query[filter] ?? ''] as string[])

  return (
    filters?.map(s => decodeURIComponent(s)).filter(s => s.length !== 0) ?? []
  )
}

const getSearchQuery = (query: NextRouter['query']): string => {
  const searchQuery = Array.isArray(query.search)
    ? query.search[0]
    : query.search
  return decodeURIComponent(searchQuery ?? '')
}

export const Resources: React.FC = () => {
  const { query, push } = useRouter()
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

  const searchQuery = getSearchQuery(query)
  const selectedTypes = getFilters(query, 'type')
  const selectedSources = getFilters(query, 'source')
  const selectedTags = getFilters(query, 'tag')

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

  // Types
  const allTypes = resources.flatMap(resource => resource.type)
  const uniqueTypes = getUniqueStrings(allTypes)

  // Sources
  const allSources = resources.flatMap(resource => resource.origin)
  const uniqueSources = getUniqueStrings(allSources)

  // Tags
  const allTags = resources.flatMap(resource => resource.tags)
  const uniqueTags = getUniqueStrings(allTags)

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
              ([key]) => key !== 'tag' && key !== 'type' && key !== 'source'
            )
          )
        }
      },
      undefined,
      { shallow: true }
    )
  }

  const onSelect =
    (prev: string[], filterName: string) =>
    (property: string, checked: boolean) => {
      if (checked) {
        setSelectedFilter(prev.concat(property), filterName)
        sendGAEvent('event', 'resource_hub_filter', {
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

  const onSelectType = onSelect(selectedTypes, 'type')
  const onSelectSource = onSelect(selectedSources, 'source')
  const onSelectTag = onSelect(selectedTags, 'tag')

  const toggleSpecificTag = (tag: string): void => {
    onSelectTag(tag, !selectedTags.includes(tag))
  }

  const noFilters = useMemo(() => {
    return (
      selectedTypes.length === 0 &&
      selectedSources.length === 0 &&
      selectedTags.length === 0
    )
  }, [selectedTypes, selectedSources, selectedTags])

  // Type filtered results
  const filteredResources = useMemo(() => {
    if (noFilters) {
      return resources
    }

    return _getFilteredResources({
      resources,
      selectedTypes,
      selectedSources,
      selectedTags
    })
  }, [noFilters, selectedTypes, selectedSources, selectedTags])

  // Search results
  const searchResults = useResourceSearch(filteredResources, searchQuery)

  // Paginated filtered/search-based results
  const visibleResults = searchResults.slice(0, PAGE_LENGTH * page)

  const shouldShowMoreButton = visibleResults.length < searchResults.length

  const sidebar = (
    <>
      <SidebarAction href={uploadResourceUrl} label='Suggest new resource' />
      <SidebarAccordion
        title='Resource type'
        items={uniqueTypes}
        selectedItems={selectedTypes}
        onChange={onSelectType}
      />

      <SidebarAccordion
        title='Source'
        items={uniqueSources}
        selectedItems={selectedSources}
        onChange={onSelectSource}
      />

      <SidebarAccordion
        title='Topics'
        items={uniqueTags.sort((a, b) =>
          a === '4337' && b === 'Introduction'
            ? -1
            : a === 'Introduction' && b === '4337'
              ? 1
              : a === 'Introduction'
                ? -1
                : b === 'Introduction'
                  ? 1
                  : a.localeCompare(b)
        )}
        selectedItems={selectedTags}
        onChange={onSelectTag}
      />
    </>
  )

  return (
    <Container>
      <div className='mt-8 mb-12 flex flex-col items-center sm:mb-16'>
        <PageTitle>Resource Hub</PageTitle>
        <SearchField
          value={searchQuery}
          placeholder='Search by name, description, or tag'
          onChange={value => {
            if (value.length === 0) onResetSearch()
            else setSelectedFilter([value], 'search')
          }}
          onReset={onResetSearch}
        />
        <p className='mt-4 mb-0 text-center text-base'>
          <span className='text-muted-foreground'>Example:</span>{' '}
          {uniqueTags.slice(0, 3).map((primaryTag, idx, { length }) => {
            return (
              <Fragment key={primaryTag + idx}>
                <SpecificTypeFilter
                  category={primaryTag}
                  onClick={toggleSpecificTag}
                />
                {idx !== length - 1 && ', '}
              </Fragment>
            )
          })}
        </p>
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
          {selectedTypes.map(category => (
            <RemovableChip
              key={category}
              label={category}
              onRemove={() => {
                onSelectType(category, false)
              }}
            />
          ))}
          {selectedSources.map(source => (
            <RemovableChip
              key={source}
              label={source}
              onRemove={() => {
                onSelectSource(source, false)
              }}
            />
          ))}
          {selectedTags.map(tag => (
            <RemovableChip
              key={tag}
              label={tag}
              onRemove={() => {
                onSelectTag(tag, false)
              }}
            />
          ))}
        </div>

        <aside className='hidden lg:block'>{sidebar}</aside>

        <div className='min-w-0 lg:col-span-3'>
          {visibleResults.length > 0 ? (
            <>
              <div className='grid gap-4 md:grid-cols-2 md:gap-[30px]'>
                {visibleResults.map((resource, idx) => (
                  <ProjectCard key={resource.name + idx} {...resource} />
                ))}
              </div>
              {shouldShowMoreButton && (
                <div className='mt-8 flex justify-center'>
                  <Button asChild size='lg'>
                    <NextLink
                      href={{ query: { ...query, page: page + 1 } }}
                      shallow
                      // Pagination marker for search engines
                      rel='next'
                      scroll={false}
                    >
                      Show more
                    </NextLink>
                  </Button>
                </div>
              )}
              <p className='mx-auto mt-8 mb-16 max-w-[470px] text-center text-sm text-muted-foreground'>
                Listings are not endorsements and are only for educational
                purposes.
              </p>
            </>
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

export default Resources

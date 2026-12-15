import { sendGAEvent } from '@next/third-parties/google'

import YouTubeEmbed from '../YouTube'
import { type KnowledgeResource } from './Resources'
import { Card } from '@/components/ui/card'
import { tagClass } from '../Filters'

import Blog from '../../assets/svg/blog-post.svg'
import Podcast from '../../assets/svg/podcast.svg'

export const ProjectCard = (resource: KnowledgeResource): JSX.Element => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ]

  return (
    <Card
      className='h-full gap-0 p-6 transition-colors hover:border-brand'
      onClick={() => {
        sendGAEvent('event', 'resource_hub_link', {
          resource_url: resource.url,
          resource_type: resource.type,
          resource_name: resource.name
        })
      }}
    >
      <a
        href={resource.url}
        target='_blank'
        rel='noreferrer'
        className='block w-full text-foreground no-underline'
      >
        {resource.type === 'Video' ? (
          <YouTubeEmbed embedId={resource.url.slice(-11)} />
        ) : resource?.image == null ? (
          resource.type === 'Blog Post' ? (
            <Blog />
          ) : (
            <Podcast />
          )
        ) : (
          <div className='min-h-[100px]'>
            <img alt='' src={resource.image} className='rounded-lg' />
          </div>
        )}

        <p className='mt-4 mb-1 text-base font-medium text-foreground'>
          {resource.name}
        </p>
        <p className='mt-0 mb-1 text-sm text-muted-foreground'>
          {months[new Date(resource.date).getMonth()] +
            ', ' +
            new Date(resource.date).getFullYear()}
        </p>
        <p className='m-0 line-clamp-5 text-sm text-muted-foreground'>
          {resource.description}
        </p>

        <div className='mt-4 flex flex-wrap gap-2'>
          <span className={tagClass}>{resource.type}</span>
          {resource.tags.map(tag => (
            <span key={tag} className={tagClass}>
              {tag}
            </span>
          ))}
        </div>
      </a>
    </Card>
  )
}

import {
  useState,
  useCallback,
  useMemo,
  useEffect,
  type ReactNode
} from 'react'
import Link from 'next/link'
import throttle from 'lodash/throttle'
import {
  CopyToClipboard,
  Code,
  Pre,
  Td,
  Table,
  Th,
  Tr
} from 'nextra/components'

import { cn } from './utils'
import { type Heading } from '../components/ApiReference/TOC'
import pathsMetadata from '../components/ApiReference/paths-metadata.json'
import HashTag from '../assets/svg/hashtag.svg'
import type Swagger from '../components/ApiReference/schemas/mainnet-swagger.json'

export const slugify: (text: string) => string = text =>
  text?.replace?.(/ /g, '-').replace(/\//g, '-')

export const getHeadingChildren = (
  swagger: typeof Swagger,
  heading: string
): Heading[] => {
  const allMethods = Object.entries(swagger.paths)
    .map(([_k, v]) => Object.entries(v))
    .flat()

  return allMethods
    .filter(
      ([, method]) =>
        method.deprecated !== true &&
        method.tags?.[0]?.toLowerCase() === heading
    )
    .map(([methodName, method]) => {
      // Strip the network prefix from the path to match paths-metadata.json format
      const cleanPath = method.path.replace(/^\/tx-service\/[^/]+/, '')

      const title =
        pathsMetadata?.[cleanPath as '/api/v1/about/ethereum-rpc/']?.[
          methodName as 'get'
        ]?.title ??
        (method.title !== '' && method.title !== undefined
          ? method.title
          : method.path + ' - ' + methodName?.toUpperCase())
      return {
        text: title,
        link: `#${slugify(title)}`,
        method: methodName
      }
    })
    .filter(child => !child.text.includes('Deprecated'))
}

export const getHeadingsFromHtml = (
  swagger: typeof Swagger,
  stringifiedHtml: string
): Heading[] => {
  const headings = stringifiedHtml.match(/<h[2]\s[^>]*>(.*?)<\/h[2]>/g)
  if (headings != null) {
    return (
      headings?.map(heading => {
        const headingText = heading
          .replace(/<[^>]*>/g, '')
          // Removing tags can join the pieces of a new one, such as
          // `<scr<b>ipt>`, so drop any angle bracket that is left.
          .replace(/[<>]/g, '')
          .replace(/&nbsp;/g, ' ')
          .split('.')[0]
          .trim()
        let link = `#${slugify(headingText)}`
        if (link.slice(-1) === '-') link = link.slice(0, -1)
        return {
          text: headingText,
          link,
          children: getHeadingChildren(swagger, headingText.toLowerCase())
        }
      }) ?? []
    )
  }
  return []
}

const HEADING_CLASSES: Record<number, string> = {
  1: 'mt-2 font-heading text-[clamp(2.125rem,1.6rem+2.2vw,3rem)] leading-[1.05] font-light tracking-[-0.03em]',
  2: 'mt-8 font-heading text-[1.875rem] leading-[1.15] font-light tracking-[-0.02em]',
  3: 'mt-4 pb-2 font-heading text-2xl leading-tight font-normal tracking-[-0.01em]',
  4: 'mt-4 font-heading text-xl leading-snug font-normal tracking-[-0.01em]',
  5: 'mt-4 font-heading text-base font-medium',
  6: 'mt-4 font-heading text-base font-medium'
}

export const MdxHeading: React.FC<{
  headingLevel: number
  children: ReactNode
}> = ({ headingLevel, children }) => {
  const Tag = `h${headingLevel}` as 'h1'
  return (
    <Tag
      id={slugify(children as string)}
      className={cn(
        'group mb-0 scroll-mt-24 text-foreground',
        HEADING_CLASSES[headingLevel]
      )}
    >
      {children as string}{' '}
      {headingLevel > 1 && (
        <a
          href={`#${slugify(children as string)}`}
          aria-label='Link to this section'
          className='inline-flex align-middle text-muted-foreground no-underline opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100'
        >
          <HashTag width='15px' height='24px' />
        </a>
      )}
    </Tag>
  )
}

const getMarkdownHeaderComponent: (
  headingLevel: number
) => React.FC<{ children: ReactNode }> =
  headingLevel =>
  ({ children }) =>
    MdxHeading({ headingLevel, children })

export const useCurrentTocIndex: (
  headings: Heading[],
  navHeight: number
) => string = (headings, navHeight) => {
  const [currentIndex, setCurrentIndex] = useState('')
  const delay = 166

  const findActiveIndex = useCallback(() => {
    let active
    const _headings = [
      ...headings,
      ...headings.flatMap(heading => heading.children)
    ]

    for (let i = _headings.length - 1; i >= 0; i -= 1) {
      const item = _headings[i]
      const node = document.getElementById(item?.link?.slice(1) ?? '')

      if (
        node != null &&
        node.offsetTop - navHeight <
          document.documentElement.scrollTop + node.clientHeight
      ) {
        active = item
        break
      }
    }
    if (active != null) {
      const nextHeading = _headings[_headings.indexOf(active) + 1]
      const nextHeadingNode = document.getElementById(
        nextHeading?.link.slice(1) ?? ''
      )
      const isNextHeadingInView =
        nextHeadingNode != null &&
        nextHeadingNode.offsetTop - navHeight <
          document.documentElement.scrollTop + window.innerHeight
      setCurrentIndex(
        isNextHeadingInView ? (nextHeading?.link ?? '') : (active?.link ?? '')
      )
    } else setCurrentIndex(_headings[0]?.children?.[0]?.link ?? '')
  }, [headings, navHeight])

  const scrollListener = useMemo(
    () => throttle(findActiveIndex, delay),
    [findActiveIndex, delay]
  )

  useEffect(() => {
    const shiftWindow: () => void = () => {
      scrollBy(0, -navHeight)
    }
    if (window.location.hash != null) shiftWindow()
    window.addEventListener('scroll', scrollListener)
    window.addEventListener('hashchange', shiftWindow)
    return () => {
      window.removeEventListener('scroll', scrollListener)
      window.removeEventListener('hashchange', shiftWindow)
    }
  }, [navHeight, scrollListener])

  return currentIndex
}

export const CustomLink: React.FC<{
  href: string
  className?: string
  children: ReactNode
  target?: string
}> = ({ children, href, className, ...props }) => (
  <Link
    href={href}
    shallow={false}
    className={cn(
      'cursor-pointer text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand',
      className
    )}
    {...props}
  >
    {children as string}
  </Link>
)

export const CustomParagraph: React.FC<{
  children: ReactNode
  isLi?: boolean
}> = ({ children, isLi }) => (
  <span>
    {isLi !== true && <br />}
    {children}
    {isLi !== true && <br />}
  </span>
)

export const CustomLi: React.FC<{
  children: ReactNode
}> = ({ children }) => (
  <li>
    <CustomParagraph isLi>{children}</CustomParagraph>
  </li>
)

export const CustomUl: React.FC<{ children: ReactNode }> = ({ children }) => (
  <ul
    style={{
      marginBlockStart: '4px',
      marginBlockEnd: '8px'
    }}
  >
    {children}
  </ul>
)

export const CustomCode: React.FC<{
  children: ReactNode
}> = ({ children }) => (
  <code className='rounded border border-solid border-border bg-secondary px-1 py-0.5 font-mono text-[0.9em]'>
    {children}
  </code>
)

export const MDXComponents = {
  p: CustomParagraph,
  li: CustomLi,
  ul: CustomUl,
  a: CustomLink,
  code: Code,
  h1: getMarkdownHeaderComponent(1),
  h2: getMarkdownHeaderComponent(2),
  h3: getMarkdownHeaderComponent(3),
  h4: getMarkdownHeaderComponent(4),
  h5: getMarkdownHeaderComponent(5),
  h6: getMarkdownHeaderComponent(6),
  table: Table,
  thead: Th,
  tr: Tr,
  td: Td,
  pre: Pre,
  CopyToClipboard
}

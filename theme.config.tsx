import { ArrowUpRight } from 'lucide-react'
import { useRouter } from 'next/router'
import type { DocsThemeConfig } from 'nextra-theme-docs'

import type { PropsWithChildren } from 'react'
import Feedback from './components/Feedback'
import Footer from './components/Footer'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './components/ui/table'

const Main: React.FC<PropsWithChildren> = ({ children }) => {
  const { asPath } = useRouter()
  return (
    <div>
      {children}
      <Feedback asPath={asPath} />
    </div>
  )
}

const config: DocsThemeConfig = {
  darkMode: false,
  nextThemes: {
    forcedTheme: 'light'
  },
  primaryHue: 151,
  primarySaturation: 59,
  logo: (
    <span className='safe-nav-brand'>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className='safe-nav-logo'
        src='/brand/safe-labs.svg'
        alt='Safe Labs'
        width={125}
        height={28}
      />
      <span className='safe-nav-tag'>Docs</span>
    </span>
  ),
  navbar: {
    // The way back to the website, where safe.global keeps its own secondary link
    extraContent: (
      <a
        className='safe-nav-site'
        href='https://safe.global'
        target='_blank'
        rel='noreferrer'
      >
        safe.global
        <ArrowUpRight aria-hidden />
      </a>
    )
  },
  project: {
    link: 'https://github.com/safe-global'
  },
  docsRepositoryBase: 'https://github.com/safe-global/safe-docs/tree/main',
  footer: {
    text: <Footer />
  },
  sidebar: {
    defaultMenuCollapseLevel: 1
  },
  toc: {
    backToTop: true
  },
  feedback: {
    useLink: () =>
      'https://github.com/safe-global/safe-docs/issues/new?assignees=&labels=nextra-feedback&projects=&template=nextra-feedback.yml&title=%5BFeedback%5D+'
  },
  head: (
    <link rel='icon' type='image/x-icon' sizes='48x48' href='/favicon.ico' />
  ),
  logoLink: '/home',
  useNextSeoProps: () => {
    // pathname, not asPath, so a hash or query on /home keeps the bare title
    const { pathname } = useRouter()
    const titleTemplate = (pathname === '/home' ? '' : '%s – ') + 'Safe Docs'
    return {
      titleTemplate
    }
  },
  main: Main,
  // Markdown tables render as the shadcn/ui table, which scrolls sideways on small screens
  components: {
    table: Table,
    thead: TableHeader,
    tbody: TableBody,
    tr: TableRow,
    th: TableHead,
    td: TableCell
  }
}

export default config

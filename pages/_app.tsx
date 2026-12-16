import type { AppProps } from 'next/app'
import Head from 'next/head'
import { GoogleAnalytics } from '@next/third-parties/google'

import MetaTags from '../components/MetaTags'
import { CookieBanner } from '../components/CookieBanner'
import { CookieBannerContextProvider } from '../components/CookieBanner/CookieBannerContext'
import '../styles/fonts.css'
import '../styles/tailwind.css'
import '../styles/styles.css'
import '@code-hike/mdx/dist/index.css'

const App = ({
  Component,
  pageProps,
  router
}: AppProps): React.ReactElement => (
  <>
    <Head>
      <MetaTags path={router.asPath} />
    </Head>
    <CookieBannerContextProvider>
      {process.env.NEXT_PUBLIC_IS_PRODUCTION === 'true' && (
        <GoogleAnalytics
          gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_TRACKING_ID ?? ''}
        />
      )}
      <Component {...pageProps} />
      <CookieBanner />
    </CookieBannerContextProvider>
  </>
)

export default App

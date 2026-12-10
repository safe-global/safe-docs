import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { ReactElement } from 'react'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { useCookieBannerContext } from './CookieBannerContext'

export const enum CookieType {
  NECESSARY = 'necessary',
  ANALYTICS = 'analytics'
}

export const CookieBanner = (): ReactElement | null => {
  const {
    isAnalyticsEnabled,
    setIsAnalyticsEnabled,
    closeBanner,
    isBannerOpen
  } = useCookieBannerContext()
  const [analytics, setAnalytics] = useState<boolean>(false)

  const handleAccept = (): void => {
    setIsAnalyticsEnabled(analytics)
    closeBanner()
  }

  const handleAcceptAll = (): void => {
    setIsAnalyticsEnabled(true)
    setAnalytics(true)
    closeBanner()
  }

  useEffect(() => {
    setAnalytics(isAnalyticsEnabled)
  }, [isAnalyticsEnabled])

  if (!isBannerOpen) {
    return null
  }

  return (
    <div
      role='region'
      aria-label='Cookie preferences'
      className='fixed bottom-0 left-0 z-[1300] w-full border-0 border-t border-solid border-border bg-background font-sans shadow-[0_-8px_24px_rgba(99,99,99,0.15)]'
    >
      <div className='mx-auto max-w-[1440px] px-4 py-6 sm:px-8'>
        <p className='m-0 text-center text-base leading-normal text-foreground'>
          We use cookies to provide you with the best experience and to help
          improve our website and application. Please read our{' '}
          <Link
            target='_blank'
            rel='noreferrer'
            href='https://safe.global/cookie'
            className='text-brand underline underline-offset-4'
          >
            Cookie Policy
          </Link>{' '}
          for more information. By clicking &quot;Accept all&quot;, you agree to
          the storing of cookies on your device to enhance site navigation,
          analyze site usage and provide customer support.
        </p>

        <form className='mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3'>
          <label className='flex items-center gap-2 text-base text-muted-foreground select-none'>
            <Checkbox name={CookieType.NECESSARY} checked disabled />
            Necessary
          </label>
          <label className='flex cursor-pointer items-center gap-2 text-base text-foreground select-none'>
            <Checkbox
              name={CookieType.ANALYTICS}
              checked={analytics}
              onCheckedChange={checked => {
                setAnalytics(checked === true)
              }}
            />
            Analytics
          </label>

          <div className='flex w-full flex-wrap justify-center gap-2 sm:w-auto'>
            <Button
              type='button'
              onClick={handleAccept}
              variant='outline'
              size='lg'
              className='min-w-[180px] flex-1 sm:flex-none'
            >
              Accept selection
            </Button>
            <Button
              type='button'
              onClick={handleAcceptAll}
              size='lg'
              className='min-w-[180px] flex-1 sm:flex-none'
            >
              Accept all
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

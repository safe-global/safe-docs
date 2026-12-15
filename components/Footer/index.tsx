import Link from 'next/link'
import { useEffect, useRef, type SyntheticEvent } from 'react'
import css from './Footer.module.css'
import { useCookieBannerContext } from '../CookieBanner/CookieBannerContext'

const SAFE_LINK = 'https://safe.global'

// Safe
const API_LINK = 'https://safe.global/api'

// Pricing
const API_PRICING_LINK = 'https://safe.global/api#plans'
const SAFE_PRO_PRICING_LINK = 'https://safe.global/pricing'

// Company
const ABOUT_LINK = 'https://safe.global/about'
const CAREERS_LINK = 'https://safe-labs.jobs.personio.com/'

// Resources
const BLOG_LINK = 'https://safe.global/blog'
const HELP_LINK = 'https://help.safe.global'
const BRAND_LINK =
  'https://safe-global.notion.site/Safe-Media-Kit-35ce7ffc829c4bedbbf828464a1b7c00'
const STATUS_LINK = 'https://status.safe.global'
const LLMS_TXT_LINK = '/llms.txt'

// Legal
const LEGAL_LINK = 'https://safe.global/legal'
const PRIVACY_LINK = 'https://safe.global/privacy'
const LICENSES_LINK = 'https://app.safe.global/licenses'
const COOKIE_LINK = 'https://app.safe.global/cookie'
const COOKIE_PREFERENCES_LINK = '#cookies'
const IMPRINT_LINK = 'https://safe.global/imprint'
const TRADEMARK_LINK = 'https://safefoundation.org/trademark'

// Socials
const GITHUB_LINK = 'https://github.com/safe-global'
const X_LINK = 'https://x.com/SafeLabs_'
const LINKEDIN_LINK = 'https://www.linkedin.com/company/safe-ecosystem/'

interface FooterLink {
  label: string
  href: string
  target: string
  rel: string
}

const safeItems: FooterLink[] = [
  {
    label: 'Safe Infrastructure',
    href: API_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Support',
    href: 'https://docs.safe.global/support',
    target: '_blank',
    rel: 'noreferrer'
  }
]

const pricingItems: FooterLink[] = [
  {
    label: 'API Pricing',
    href: API_PRICING_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Safe Pro Pricing',
    href: SAFE_PRO_PRICING_LINK,
    target: '_blank',
    rel: 'noreferrer'
  }
]

const companyItems: FooterLink[] = [
  {
    label: 'About',
    href: ABOUT_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Careers',
    href: CAREERS_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Imprint',
    href: IMPRINT_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Legal',
    href: LEGAL_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Privacy',
    href: PRIVACY_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Trademark',
    href: TRADEMARK_LINK,
    target: '_blank',
    rel: 'noreferrer'
  }
]

const resourcesItems: FooterLink[] = [
  {
    label: 'Blog',
    href: BLOG_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Help Center',
    href: HELP_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Brand Kit',
    href: BRAND_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Status',
    href: STATUS_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'llms.txt',
    href: LLMS_TXT_LINK,
    target: '_blank',
    rel: 'noreferrer'
  }
]

const policyItems: FooterLink[] = [
  {
    label: 'Licenses',
    href: LICENSES_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Cookie Policy',
    href: COOKIE_LINK,
    target: '_blank',
    rel: 'noreferrer'
  },
  {
    label: 'Preferences',
    href: COOKIE_PREFERENCES_LINK,
    target: '_blank',
    rel: 'noreferrer'
  }
]

const LinksColumn: React.FC<{
  title: string
  items: FooterLink[]
}> = ({ title, items }) => (
  <div className={css.column}>
    <span className={css.label}>{title}</span>
    <ul className={css.list}>
      {items.map(item => (
        <li key={item.href}>
          <Link
            className={css.link}
            href={item.href}
            target={item.target}
            rel={item.rel}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
)

// Mirrors the safe.global footer, minus its newsletter form
const Footer: React.FC = () => {
  const { openBanner } = useCookieBannerContext()
  const patternRef = useRef<HTMLVideoElement>(null)

  // The pattern stays on its still frame for visitors who ask for reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      patternRef.current?.pause()
    }
  }, [])

  const showBanner = (e: SyntheticEvent): void => {
    // Prevent opening the hash link
    e.preventDefault()
    openBanner()
  }

  return (
    <div className={css.footer}>
      <div className={css.top}>
        <p className={css.headline}>
          Multisig wallet security for your onchain assets
        </p>
        <div className={css.columns}>
          <LinksColumn title='Developers' items={safeItems} />
          <LinksColumn title='Pricing' items={pricingItems} />
          <LinksColumn title='Company' items={companyItems} />
          <LinksColumn title='Resources' items={resourcesItems} />
        </div>
      </div>
      <div className={css.pattern} aria-hidden>
        <video
          ref={patternRef}
          autoPlay
          loop
          muted
          playsInline
          preload='metadata'
          poster='/brand/footer-pattern.webp'
        >
          <source src='/brand/footer.webm' type='video/webm' />
          <source src='/brand/footer.mp4' type='video/mp4' />
        </video>
      </div>
      <div className={css.bottom}>
        <Link href={SAFE_LINK} target='_blank' rel='noreferrer'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={css.wordmark}
            src='/brand/safe-labs.svg'
            alt='Safe Labs'
            width={362}
            height={81}
            loading='lazy'
          />
        </Link>
        <div className={css.meta}>
          <div className={css.legal}>
            <p className={css.copyright}>
              © {new Date().getFullYear()} Safe.global. All rights reserved.
            </p>
            <ul className={css.policies}>
              {policyItems.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    target={item.target}
                    rel={item.rel}
                    onClick={
                      item.href === COOKIE_PREFERENCES_LINK
                        ? showBanner
                        : undefined
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={css.socials}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src='/brand/socials.svg'
              alt='Safe on GitHub, X and LinkedIn'
              width={161}
              height={47}
              loading='lazy'
            />
            <div className={css.socialLinks}>
              <a
                href={GITHUB_LINK}
                target='_blank'
                rel='noreferrer'
                aria-label='GitHub'
              />
              <a
                href={X_LINK}
                target='_blank'
                rel='noreferrer'
                aria-label='X (Twitter)'
              />
              <a
                href={LINKEDIN_LINK}
                target='_blank'
                rel='noreferrer'
                aria-label='LinkedIn'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer

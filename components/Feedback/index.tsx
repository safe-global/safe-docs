import { sendGAEvent } from '@next/third-parties/google'
import NextLink from 'next/link'
import { useContext, useEffect, useState } from 'react'

import Check from '../../assets/svg/check.svg'
import FeedbackBad from '../../assets/svg/feedback-bad.svg'
import FeedbackGood from '../../assets/svg/feedback-good.svg'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { NetworkContext } from '../ApiReference/Network'

const questionClass = 'mt-6 mb-2 text-base leading-snug text-foreground'

const ReportIssue: React.FC<{
  small?: boolean
  asPath?: string
  network?: string
}> = ({ small = false, asPath, network }) => (
  <Button
    asChild
    variant={small ? 'secondary' : 'ghost'}
    size='sm'
    className={cn('text-muted-foreground', small && 'h-8 px-3 text-[13px]')}
  >
    <NextLink
      target='_blank'
      rel='noopener noreferrer'
      href='https://github.com/safe-global/safe-docs/issues/new?assignees=&labels=nextra-feedback&projects=&template=nextra-feedback.yml&title=%5BFeedback%5D+'
      onClick={() => {
        sendGAEvent('event', 'issue', {
          ...(asPath?.includes('transaction-service-reference') === true
            ? { network }
            : {})
        })
      }}
    >
      Report issue
    </NextLink>
  </Button>
)

const Feedback: React.FC<{
  label?: string
  asPath?: string
  small?: boolean
}> = ({ label, asPath, small = false }) => {
  const [network] = useContext(NetworkContext)
  const [isPositive, setIsPositive] = useState<boolean | null>(null)
  const [feedback, setFeedback] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [steps, setSteps] = useState('')
  const [version, setVersion] = useState('')
  const [errorFix, setErrorFix] = useState('')

  useEffect(() => {
    setIsPositive(null)
    setFeedback('')
    setSteps('')
    setVersion('')
    setErrorFix('')
    setSubmitted(false)
  }, [asPath])

  if (asPath === '/support' || asPath === '/resource-hub') return null

  const handleSubmit = async (): Promise<void> => {
    const feedbackId = crypto.randomUUID()
    setLoading(true)
    sendGAEvent('event', 'feedback_comments', {
      positive: isPositive === true ? 1 : 0,
      feedbackId,
      ...(asPath?.includes('transaction-service-reference') === true
        ? { network }
        : {})
    })
    if (
      process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL != null &&
      process.env.NEXT_PUBLIC_IS_PRODUCTION === 'true'
    ) {
      await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL, {
        method: 'POST',
        body: JSON.stringify({
          date: new Date().getTime(),
          feedbackId,
          asPath,
          positive: isPositive === true ? 1 : 0,
          feedback,
          steps,
          version,
          errorFix,
          ...(asPath?.includes('transaction-service-reference') === true
            ? { network }
            : {})
        })
      }).catch(console.error)
    }
    setLoading(false)
    setSubmitted(true)
  }

  const networkParam =
    asPath?.includes('transaction-service-reference') === true
      ? { network }
      : {}
  const vote = (positive: boolean): void => {
    sendGAEvent('event', 'feedback', {
      ...(positive ? {} : { asPath }),
      positive: positive ? 1 : 0,
      ...networkParam
    })
    setIsPositive(positive)
  }

  return (
    <div
      className={cn(
        'mt-6 rounded-lg font-sans',
        small ? 'p-2' : 'p-6',
        label == null && 'border border-solid border-border'
      )}
    >
      {submitted ? (
        <div
          role='status'
          className={cn(
            'flex items-center justify-center gap-3',
            !small && 'flex-col'
          )}
        >
          <Check width='32px' />
          <p className='m-0 text-base font-bold text-foreground'>
            Thank you for your feedback!
          </p>
        </div>
      ) : isPositive != null ? (
        <div className='flex flex-col'>
          <label
            htmlFor={`feedback-${asPath ?? ''}`}
            className='mb-3 text-base text-foreground'
          >
            {isPositive ? 'What was most helpful?' : 'What can we improve?'}
          </label>
          <Textarea
            id={`feedback-${asPath ?? ''}`}
            value={feedback}
            onChange={e => {
              setFeedback(e.target.value)
            }}
          />
          {!isPositive && (
            <Accordion type='single' collapsible className='mt-2'>
              <AccordionItem value='details' className='border-b-0'>
                <AccordionTrigger>More details</AccordionTrigger>
                <AccordionContent>
                  <p className={cn(questionClass, 'mt-0')}>
                    Can you provide the exact steps you took before receiving
                    the error? For example, the commands you ran.
                  </p>
                  <Textarea
                    aria-label='Steps you took before the error'
                    placeholder='1. I ran npm dev.'
                    onChange={e => {
                      setSteps(e.target.value)
                    }}
                    value={steps}
                  />
                  <p className={questionClass}>
                    What version of Safe Smart Account, SDK, or API are you
                    using, if applicable? If a package is related to the error,
                    please provide a version.
                  </p>
                  <Textarea
                    aria-label='Version you are using'
                    placeholder='@safe-global/protocol-kit v4.0.3'
                    onChange={e => {
                      setVersion(e.target.value)
                    }}
                    value={version}
                  />
                  <p className={questionClass}>
                    Were you able to fix the error? If so, what steps did you
                    follow?
                  </p>
                  <Textarea
                    aria-label='How you fixed the error'
                    placeholder="1. I right-clicked and selected 'Fix all issues automatically'."
                    onChange={e => {
                      setErrorFix(e.target.value)
                    }}
                    value={errorFix}
                  />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
          <div className='mt-4'>
            <Button
              variant='outline'
              onClick={() => {
                void handleSubmit()
              }}
              disabled={loading || feedback === ''}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
        </div>
      ) : label != null ? (
        <div className='flex flex-wrap items-center gap-1.5'>
          <p
            className={cn(
              'm-0 text-foreground',
              small ? 'mr-1 text-[13px]' : 'mr-4 text-base text-brand'
            )}
          >
            {label}
          </p>
          <Button
            variant='secondary'
            size='sm'
            className={cn('min-w-12', small && 'h-8 px-3 text-[13px]')}
            onClick={() => {
              vote(true)
            }}
          >
            Yes
          </Button>
          <Button
            variant='secondary'
            size='sm'
            className={cn('min-w-12', small && 'h-8 px-3 text-[13px]')}
            onClick={() => {
              vote(false)
            }}
          >
            No
          </Button>
          <ReportIssue {...{ asPath, network }} small />
        </div>
      ) : (
        <div className='flex flex-col items-center'>
          <p className='m-0 text-center text-base font-bold text-foreground'>
            Was this page helpful?
          </p>
          <div className='mt-2 flex gap-3'>
            <Button
              variant='ghost'
              size='icon'
              aria-label='Yes, this page was helpful'
              className='rounded-full [&_svg]:size-6 hover:[&_svg_path]:stroke-brand'
              onClick={() => {
                vote(true)
              }}
            >
              <FeedbackGood width='24px' />
            </Button>
            <Button
              variant='ghost'
              size='icon'
              aria-label='No, this page was not helpful'
              className='rounded-full [&_svg]:size-6 hover:[&_svg_path]:stroke-destructive'
              onClick={() => {
                vote(false)
              }}
            >
              <FeedbackBad width='24px' />
            </Button>
          </div>
          {!small && <ReportIssue />}
        </div>
      )}
    </div>
  )
}

export default Feedback

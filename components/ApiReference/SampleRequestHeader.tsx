import { useContext } from 'react'

import { Button } from '@/components/ui/button'
import { NetworkContext } from './Network'
import { MdxHeading } from '../../lib/mdx'

const SampleRequestHeader: React.FC<{
  method: string
  pathWithParams: string
  disableSwagger: boolean
}> = ({ method: _method, pathWithParams: _pathWithParams, disableSwagger }) => {
  const [network] = useContext(NetworkContext)

  return (
    <div className='flex flex-wrap items-center justify-between gap-2'>
      <MdxHeading headingLevel={4}>Sample Request</MdxHeading>
      {!disableSwagger && (
        <Button asChild variant='secondary' size='sm' className='mt-2 text-sm'>
          <a href={network} target='_blank' rel='noopener noreferrer'>
            Try it on Swagger
          </a>
        </Button>
      )}
    </div>
  )
}

export default SampleRequestHeader

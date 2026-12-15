import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import Property from './Property'
import { MdxHeading } from '../../lib/mdx'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Response: React.FC<{ response: any; index: number }> = ({
  response,
  index
}) => {
  const isSuccess = response.code.startsWith('2') === true
  const content = response.content?.['application/json']
  const type = content?.schema?.type
  const properties =
    type === undefined
      ? []
      : Object.entries(
          (type === 'object'
            ? content?.schema?.properties
            : content?.schema?.items) ?? {}
        ).map(([key, value]) => ({
          name: key,
          value,
          required: content?.schema?.required?.includes(key)
        }))
  const hasProperties = properties.length > 0

  return (
    <Accordion
      type='single'
      collapsible
      defaultValue={index === 0 && hasProperties ? 'response' : undefined}
    >
      <AccordionItem value='response'>
        <AccordionTrigger
          disabled={!hasProperties}
          hideChevron={!hasProperties}
          className='py-3.5'
        >
          <span className='flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1'>
            <span>
              {response.code}{' '}
              {response.description?.length > 0 ? response?.description : 'OK'}
              {type !== undefined && ' - ' + type}
            </span>
            <span className='flex items-center gap-3'>
              <span className='text-sm text-muted-foreground'>
                application/json
              </span>
              <Badge
                variant={isSuccess ? 'success' : 'danger'}
                className='rounded-md'
              >
                {isSuccess ? 'Success' : 'Error'}
              </Badge>
            </span>
          </span>
        </AccordionTrigger>
        <AccordionContent>
          {properties
            ?.filter(
              property => !(type === 'array' && property.name !== 'properties')
            )
            ?.map?.((property, index) =>
              type === 'object' ? (
                <Property
                  key={index}
                  property={property}
                  required={property.required}
                />
              ) : (
                Object.entries(property.value as Record<string, unknown>)
                  .map(([name, value]) => ({ name, value }))
                  .map((_property, index) => (
                    <Property
                      key={index}
                      property={_property}
                      required={property.required}
                    />
                  ))
              )
            )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Responses: React.FC<{ responses: any[] }> = ({ responses }) => {
  return (
    <div className='mt-4'>
      <MdxHeading headingLevel={4}>Responses</MdxHeading>
      {responses?.map?.((response, index) => (
        <Response key={index} index={index} response={response} />
      ))}
    </div>
  )
}

export default Responses

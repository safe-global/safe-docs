import {
  createContext,
  useState,
  type Dispatch,
  type SetStateAction,
  type PropsWithChildren,
  useContext
} from 'react'
import Router from 'next/router'
import { capitalize } from 'lodash'
import { Download } from 'lucide-react'
import { CopyToClipboard } from 'nextra/components'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import txServiceNetworks from './tx-service-networks.json'

/**
 * Finds the default network for the NetworkContext.
 * Currently, Sepolia is the default network.
 */
const defaultNetworkUrl = 'https://api.safe.global/tx-service/sep'

export const NetworkContext = createContext<
  [string, Dispatch<SetStateAction<string>>]
>([defaultNetworkUrl, () => {}])

export const NetworkProvider: React.FC<
  PropsWithChildren<{ networkName: string }>
> = ({ children, networkName }) => {
  const state = useState(
    txServiceNetworks.find(network => network.networkName === networkName)
      ?.txServiceUrl ?? ''
  )
  return (
    <NetworkContext.Provider value={state}>{children}</NetworkContext.Provider>
  )
}

const NetworkSwitcher: React.FC = () => {
  const [network] = useContext(NetworkContext)
  return (
    <div className='mt-4 mb-8 flex flex-col gap-3 lg:flex-row lg:items-center'>
      <Select
        value={network}
        onValueChange={url => {
          const selected = txServiceNetworks.find(n => n.txServiceUrl === url)
          if (selected != null) {
            // The router singleton, not the hook: this component is also rendered to a string
            // at build time, where no router is mounted.
            void Router.push(
              '/core-api/transaction-service-reference/' + selected.networkName
            )
          }
        }}
      >
        <SelectTrigger aria-label='Network' className='w-full lg:w-56'>
          <SelectValue placeholder='Select a network' />
        </SelectTrigger>
        <SelectContent className='max-h-80'>
          {txServiceNetworks.map(networkConfig => (
            <SelectItem
              key={networkConfig.txServiceUrl}
              value={networkConfig.txServiceUrl}
            >
              {capitalize(networkConfig.networkName.replace('-', ' '))}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className='flex min-w-0 items-center gap-2 text-sm'>
        <a
          href={network}
          target='_blank'
          rel='noopener noreferrer'
          className='min-w-0 overflow-x-auto whitespace-nowrap text-foreground no-underline hover:text-brand'
        >
          <strong>Base URL:</strong> {network}
        </a>
        <CopyToClipboard getValue={() => `${network}`} />
      </div>
      <Button asChild className='w-full lg:ml-auto lg:w-auto'>
        <a href={network + '/schema'} target='_blank' rel='noopener noreferrer'>
          Download Specs
          <Download aria-hidden />
        </a>
      </Button>
    </div>
  )
}

export default NetworkSwitcher

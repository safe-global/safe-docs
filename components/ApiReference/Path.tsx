import { CopyToClipboard } from 'nextra/components'
import { useContext } from 'react'

import Method from './Method'
import { NetworkContext } from './Network'

const Path: React.FC<{ path: string; method: string }> = ({ path, method }) => {
  const [network] = useContext(NetworkContext)
  const parts = path.split('/')
  return (
    <div className='mb-4 flex items-center gap-2 rounded-lg border border-solid border-border py-1.5 pr-1.5 pl-2 text-sm whitespace-nowrap'>
      <Method method={method} />
      <div className='min-w-0 flex-1 overflow-x-auto font-mono text-[13px]'>
        {parts.map((p, i) => {
          const isParam = p.startsWith('{')
          return (
            <span key={i}>
              <span className={isParam ? 'font-bold text-caution' : undefined}>
                {p}
                {i < parts.length - 1 && !isParam && <span>/</span>}
              </span>
              {isParam && <span>/</span>}
            </span>
          )
        })}
      </div>
      <CopyToClipboard getValue={() => `${network}${path}`} />
    </div>
  )
}

export default Path

import { Loader2 } from 'lucide-react'

const Loader: React.FC = () => (
  <div
    className='flex h-screen items-center justify-center text-brand'
    role='status'
    aria-label='Loading'
  >
    <Loader2 className='size-10 animate-spin' aria-hidden />
  </div>
)

export default Loader

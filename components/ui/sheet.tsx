import * as DialogPrimitive from '@radix-ui/react-dialog'
import { ArrowLeft } from 'lucide-react'

import { cn } from '@/lib/utils'

// A full-screen panel with a title bar and a back button: the filters and the API contents on
// small screens.
export const Sheet: React.FC<{
  open: boolean
  onClose: () => void
  title: string
  className?: string
  children: React.ReactNode
}> = ({ open, onClose, title, className, children }) => (
  <DialogPrimitive.Root
    open={open}
    onOpenChange={isOpen => {
      if (!isOpen) onClose()
    }}
  >
    <DialogPrimitive.Portal>
      <DialogPrimitive.Content
        aria-describedby={undefined}
        className='fixed inset-0 z-[1200] flex flex-col bg-background font-sans text-foreground outline-none'
      >
        <div className='flex h-16 shrink-0 items-center border-0 border-b border-solid border-border'>
          <DialogPrimitive.Close
            aria-label='Back'
            className='flex h-full w-16 cursor-pointer items-center justify-center border-0 border-r border-solid border-border bg-transparent text-foreground outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring'
          >
            <ArrowLeft className='size-5' aria-hidden />
          </DialogPrimitive.Close>
          <DialogPrimitive.Title className='m-0 px-4 font-sans text-xl font-normal'>
            {title}
          </DialogPrimitive.Title>
        </div>
        <div
          className={cn('flex flex-1 flex-col overflow-y-auto p-4', className)}
        >
          {children}
        </div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
)

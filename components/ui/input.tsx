import { forwardRef } from 'react'

import { cn } from '@/lib/utils'

const fieldClass =
  'w-full rounded-lg border border-solid border-input bg-background px-3.5 font-sans text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50'

const Input = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = 'text', ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(fieldClass, 'h-11', className)}
    {...props}
  />
))
Input.displayName = 'Input'

const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, rows = 4, ...props }, ref) => (
  <textarea
    ref={ref}
    rows={rows}
    className={cn(fieldClass, 'min-h-24 py-2.5 leading-normal', className)}
    {...props}
  />
))
Textarea.displayName = 'Textarea'

export { Input, Textarea }

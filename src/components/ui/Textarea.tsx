import * as React from 'react';
import { cn } from '../../lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[100px] w-full rounded-lg border-[1.5px] border-[rgba(26,77,62,0.22)] bg-white px-4 py-3 text-base text-[#111827] placeholder:text-[#9ca3af] transition-colors focus-visible:outline-none focus-visible:border-[#2d6b56] focus-visible:ring-2 focus-visible:ring-[rgba(26,77,62,0.15)] disabled:cursor-not-allowed disabled:opacity-50 font-[Inter,system-ui,sans-serif] resize-vertical',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };

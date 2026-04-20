import * as React from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-lg border-[1.5px] border-[rgba(26,77,62,0.22)] bg-white px-4 py-2 text-base text-[#111827] placeholder:text-[#9ca3af] transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:border-[#2d6b56] focus-visible:ring-2 focus-visible:ring-[rgba(26,77,62,0.15)] disabled:cursor-not-allowed disabled:opacity-50 font-[Inter,system-ui,sans-serif]',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };

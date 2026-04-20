import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[0.625rem] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-[Space_Grotesk,system-ui,sans-serif]',
  {
    variants: {
      variant: {
        primary:
          'bg-[#1a4d3e] text-white border-2 border-[#1a4d3e] hover:bg-[#2d6b56] hover:border-[#2d6b56] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(26,77,62,0.25)] focus-visible:ring-[#f5a623]',
        accent:
          'bg-[#f5a623] text-gray-900 border-2 border-[#f5a623] font-bold hover:bg-[#d4891a] hover:border-[#d4891a] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(245,166,35,0.4)] focus-visible:ring-[#1a4d3e]',
        outline:
          'bg-transparent text-[#1a4d3e] border-2 border-[#1a4d3e] hover:bg-[#1a4d3e] hover:text-white hover:-translate-y-0.5 focus-visible:ring-[#f5a623]',
        ghost:
          'bg-transparent text-[#1a4d3e] hover:bg-[#e8f2ee] focus-visible:ring-[#1a4d3e]',
        link:
          'bg-transparent text-[#1a4d3e] underline-offset-4 hover:underline focus-visible:ring-[#1a4d3e] p-0 h-auto',
      },
      size: {
        sm:  'h-9 px-4 text-sm',
        md:  'h-11 px-6 text-base',
        lg:  'h-13 px-8 text-lg',
        icon:'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold font-[Inter,system-ui,sans-serif] transition-colors',
  {
    variants: {
      variant: {
        default:
          'border-[rgba(26,77,62,0.2)] bg-[#e8f2ee] text-[#113326]',
        accent:
          'border-[rgba(212,137,26,0.3)] bg-[#fef3da] text-[#92470a]',
        outline:
          'border-[#1a4d3e] text-[#1a4d3e] bg-transparent',
        dark:
          'border-transparent bg-[#1a4d3e] text-white',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

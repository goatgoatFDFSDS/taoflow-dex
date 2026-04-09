'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  elevated?: boolean;
  glow?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ hoverable = false, elevated = false, glow = false, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border border-white/5 bg-bg-card',
          hoverable && 'cursor-pointer transition-all duration-200 hover:border-white/10 hover:bg-bg-elevated hover:-translate-y-0.5 shadow-card hover:shadow-card-hover',
          elevated && 'bg-bg-elevated',
          glow && 'hover:shadow-glow-blue',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
export default Card;

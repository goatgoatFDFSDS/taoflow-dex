'use client';

import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: string;
  error?: string;
  suffix?: React.ReactNode;
  prefix?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, suffix, prefix, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {prefix && (
            <div className="absolute left-3 text-slate-400">{prefix}</div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full bg-bg-secondary border border-white/8 rounded-xl px-3 py-2.5',
              'text-sm text-white placeholder:text-slate-500',
              'focus:outline-none focus:border-accent-blue/40 focus:bg-bg-elevated',
              'transition-all duration-200',
              prefix && 'pl-9',
              suffix && 'pr-12',
              error && 'border-red-500/50 focus:border-red-500/70',
              className
            )}
            {...props}
          />
          {suffix && (
            <div className="absolute right-3 text-slate-400">{suffix}</div>
          )}
        </div>
        {error && (
          <p className="mt-1 text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;

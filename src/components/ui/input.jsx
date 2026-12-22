import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
export const inputClass = 'flex h-9 w-full rounded-md border border-input bg-card px-3 py-1 text-sm text-card-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-card-foreground';
export const Input = forwardRef(({ className, type, ...p }, ref) => <input ref={ref} type={type} className={cn(inputClass, className)} {...p} />);
Input.displayName = 'Input';
// Native <select> styled like the other inputs.
export const NativeSelect = ({ className, ...p }) => <select className={cn(inputClass, className)} {...p} />;

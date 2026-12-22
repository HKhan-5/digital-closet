import * as P from '@radix-ui/react-popover';
import { cn } from '@/lib/utils';
export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export const PopoverContent = ({ className, align = 'end', sideOffset = 8, ...p }) => (
  <P.Portal>
    <P.Content align={align} sideOffset={sideOffset} className={cn('z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none', className)} {...p} />
  </P.Portal>
);

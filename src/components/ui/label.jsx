import * as L from '@radix-ui/react-label';
import { cn } from '@/lib/utils';
export const Label = ({ className, ...p }) => <L.Root className={cn('text-sm font-medium leading-none', className)} {...p} />;

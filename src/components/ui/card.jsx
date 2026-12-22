import { cn } from '@/lib/utils';
export const Card = ({ className, ...p }) => <div className={cn('rounded-xl border bg-card text-card-foreground shadow', className)} {...p} />;
export const CardHeader = ({ className, ...p }) => <div className={cn('flex flex-col space-y-1.5 p-4', className)} {...p} />;
export const CardTitle = ({ className, ...p }) => <h3 className={cn('font-semibold leading-none', className)} {...p} />;
export const CardContent = ({ className, ...p }) => <div className={cn('p-4 pt-0', className)} {...p} />;

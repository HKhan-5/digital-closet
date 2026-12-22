import * as S from '@radix-ui/react-slider';
import { cn } from '@/lib/utils';
export const Slider = ({ className, ...p }) => (
  <S.Root className={cn('relative flex h-5 w-full touch-none select-none items-center', className)} {...p}>
    <S.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary"><S.Range className="absolute h-full bg-primary" /></S.Track>
    <S.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-card shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
  </S.Root>
);

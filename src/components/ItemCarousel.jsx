import { ChevronLeft, ChevronRight, Lock, Unlock } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card } from '@/components/ui/card.jsx';
import { wear } from './layout.js';
import { cn } from '@/lib/utils';

// One slot of the outfit. The slots are stacked in the page, so together they read as one look.
export default function ItemCarousel({ category, locked, onLock, className }) {
  const { present, set } = useCloset();
  const list = present.items.filter(i => i.category === category);
  const index = list.findIndex(i => i.id === present.outfit[category]);
  const step = by => {
    if (!list.length) return;
    const next = index < 0 ? 0 : (index + by + list.length) % list.length;
    set(d => ({ ...d, outfit: wear(d.outfit, category, list[next].id) }));
  };
  return (
    <Card className={cn('relative min-h-[11rem] flex-1 gap-0 overflow-hidden bg-stage py-0 lg:min-h-0', className)}>
      {index >= 0
        ? <img key={list[index].id} src={list[index].image} alt={list[index].name} className="absolute inset-0 h-full w-full animate-slide object-contain px-14 py-2 motion-reduce:animate-none" />
        : <p className="absolute inset-0 grid place-items-center px-16 text-center text-sm text-card-foreground">{list.length ? `Press an arrow to pick a ${category}` : `Add a ${category} to start`}</p>}
      <span className="absolute left-3 top-2 rounded bg-card px-2 py-0.5 text-xs font-semibold capitalize text-card-foreground">{category}</span>
      <Button size="sm" variant={locked ? 'default' : 'outline'} className="absolute right-2 top-2" onClick={onLock} aria-pressed={locked}>
        {locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}{locked ? 'Locked' : 'Lock'}
      </Button>
      <Button variant="outline" size="icon" className="absolute left-2 top-1/2 -translate-y-1/2" onClick={() => step(-1)} disabled={locked} aria-label={`Previous ${category}`}><ChevronLeft className="h-5 w-5" /></Button>
      <Button variant="outline" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={() => step(1)} disabled={locked} aria-label={`Next ${category}`}><ChevronRight className="h-5 w-5" /></Button>
    </Card>
  );
}

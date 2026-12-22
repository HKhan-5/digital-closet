import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Lock, Unlock } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { wear } from './layout.js';

const SLIDE = 'absolute inset-0 h-full w-full object-contain px-14 py-2';

// One slot of the outfit. Changing the piece turns the page: the old one slides out, the new one slides in.
export default function ItemCarousel({ category, locked, onLock, className, instant = false }) {
  const { present, set } = useCloset();
  const list = present.items.filter(i => i.category === category);
  const index = list.findIndex(i => i.id === present.outfit[category]);
  const current = list[index];
  const direction = useRef(1); // 1 = next (slides left), -1 = previous (slides right)

  // `view` remembers which piece was showing, so it can slide out while the new one slides in.
  const [view, setView] = useState({ id: current?.id, prev: null, dir: 1 });
  if (current?.id !== view.id) {
    setView({ id: current?.id, prev: instant ? null : view.id, dir: direction.current });
  }
  useEffect(() => {
    if (!view.prev) return;
    const t = setTimeout(() => setView(v => ({ ...v, prev: null })), 450);
    return () => clearTimeout(t);
  }, [view.id, view.prev]);

  const step = by => {
    if (!list.length) return;
    direction.current = by;
    const next = index < 0 ? 0 : (index + by + list.length) % list.length;
    set(d => ({ ...d, outfit: wear(d.outfit, category, list[next].id) }));
  };

  const dirName = view.dir > 0 ? 'next' : 'prev';
  const outgoing = view.prev && list.find(i => i.id === view.prev);

  return (
    <Card className={cn('relative min-h-[11rem] flex-1 gap-0 overflow-hidden bg-stage py-0 lg:min-h-0', className)}>
      {outgoing && (
        <img key={outgoing.id} src={outgoing.image} alt="" aria-hidden
          className={cn(SLIDE, `animate-page-out-${dirName}`, 'motion-reduce:hidden')} />
      )}
      {current
        ? <img key={current.id} src={current.image} alt={current.name}
            className={cn(SLIDE, view.prev && `animate-page-in-${dirName}`, 'motion-reduce:animate-none')} />
        : <p className="absolute inset-0 grid place-items-center px-16 text-center text-sm text-card-foreground">
            {list.length ? `Press an arrow to pick a ${category}` : `Add a ${category} to start`}
          </p>}
      <span className="absolute left-3 top-2 rounded bg-card px-2 py-0.5 text-xs font-semibold capitalize text-card-foreground">{category}</span>
      <Button size="sm" variant={locked ? 'default' : 'outline'} className="absolute right-2 top-2" onClick={onLock} aria-pressed={locked}>
        {locked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}{locked ? 'Locked' : 'Lock'}
      </Button>
      <Button variant="outline" size="icon" className="absolute left-2 top-1/2 -translate-y-1/2" onClick={() => step(-1)} disabled={locked} aria-label={`Previous ${category}`}><ChevronLeft className="h-5 w-5" /></Button>
      <Button variant="outline" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={() => step(1)} disabled={locked} aria-label={`Next ${category}`}><ChevronRight className="h-5 w-5" /></Button>
    </Card>
  );
}
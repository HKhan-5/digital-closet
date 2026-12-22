import { useRef } from 'react';
import { useCloset } from '@/state/ClosetContext.jsx';
import { cn } from '@/lib/utils';
import { STAGE, ORDER, fitOf } from './layout.js';

export default function OutfitCanvas({ className, selected, onSelect, onFit }) {
  const { present, commit } = useCloset();
  const stage = useRef(null);
  const drag = useRef(null);
  const move = e => {
    const d = drag.current;
    if (!d) return;
    const k = STAGE.w / stage.current.clientWidth;
    onFit(d.id, { ...d.fit, x: d.fit.x + (e.clientX - d.x) * k, y: d.fit.y + (e.clientY - d.y) * k }, d.tag);
  };
  const end = () => { drag.current = null; commit(); };
  return (
    <div ref={stage} className={cn('relative aspect-[3/5] overflow-hidden rounded-xl border bg-stage shadow-lg', className)}>
      {present.model && <img className="pointer-events-none absolute inset-0 h-full w-full object-contain" src={present.model} alt="You" />}
      {ORDER.map(slot => {
        const item = present.items.find(i => i.id === present.outfit[slot]);
        if (!item) return null;
        const f = fitOf(item);
        return (
          <img key={item.id} src={item.image} alt={item.name} draggable="false" data-keep
            className={cn('absolute cursor-grab touch-none select-none', selected === item.id && 'outline-dashed outline-2 outline-primary')}
            style={{ left: `${f.x / STAGE.w * 100}%`, top: `${f.y / STAGE.h * 100}%`,
              width: `${STAGE.item * f.scale / STAGE.w * 100}%`, transform: `translate(-50%,-50%) rotate(${f.rotation}deg)` }}
            onPointerDown={e => {
              e.currentTarget.setPointerCapture(e.pointerId);
              onSelect(item.id);
              drag.current = { id: item.id, fit: f, x: e.clientX, y: e.clientY, tag: `drag-${Date.now()}` };
            }}
            onPointerMove={move} onPointerUp={end} onPointerCancel={end} />
        );
      })}
    </div>
  );
}

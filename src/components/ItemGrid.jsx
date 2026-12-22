import { Trash2 } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import { Button } from '@/components/ui/button';
import { wear } from './layout.js';
import EditItem from './EditItem.jsx';

export default function ItemGrid({ category }) {
  const { present, set } = useCloset();
  const list = present.items.filter(i => i.category === category);
  const remove = id => set(d => ({
    ...d,
    items: d.items.filter(i => i.id !== id),
    outfit: Object.fromEntries(Object.entries(d.outfit).filter(([, v]) => v !== id)),
  }));
  if (!list.length) return <p className="text-sm">Nothing here yet. Use Add item in the top bar.</p>;
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5">
      {list.map(i => (
        <div key={i.id} className="flex flex-col gap-1">
          <button
            title={i.name}
            className="flex flex-col gap-1 rounded-md bg-stage p-1 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => set(d => ({ ...d, outfit: wear(d.outfit, category, i.id) }))}
          >
            <img src={i.image} alt="" className="aspect-square w-full object-contain" />
            <span className="w-full truncate text-center">{i.name}</span>
          </button>
          <div className="flex justify-center">
            <EditItem item={i} />
            <Button size="sm" variant="ghost" onClick={() => remove(i.id)} aria-label={`Delete ${i.name}`}><Trash2 className="h-4 w-4" /></Button>
          </div>
        </div>
      ))}
    </div>
  );
}
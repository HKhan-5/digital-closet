import { Button } from '@/components/ui/button.jsx';
import { CATEGORIES } from './layout.js';

export default function CategoryBar({ active, onPick }) {
  return (
    <div className="flex flex-wrap gap-1" role="group" aria-label="Browse by category">
      {CATEGORIES.map(c => (
        <Button key={c} size="sm" className="capitalize" variant={active === c ? 'default' : 'outline'} aria-pressed={active === c} onClick={() => onPick(active === c ? null : c)}>{c}</Button>
      ))}
    </div>
  );
}

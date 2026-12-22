import { useCloset } from '@/state/ClosetContext.jsx';
import { Slider } from '@/components/ui/slider.jsx';
import { Label } from '@/components/ui/label.jsx';
import { fitOf } from './layout.js';

const SLIDERS = [['scale', 'Size', 0.3, 2.5, 0.05], ['rotation', 'Rotate', -180, 180, 1]];

export default function FitControls({ id, onFit }) {
  const { present, commit } = useCloset();
  const item = present.items.find(i => i.id === id);
  if (!item) return <p className="text-sm">Tap a piece to move, resize or rotate it.</p>;
  const f = fitOf(item);
  return (
    <div className="grid gap-4">
      {SLIDERS.map(([k, label, min, max, step]) => (
        <div key={k} className="grid gap-2">
          <Label>{label}: {item.name}</Label>
          <Slider min={min} max={max} step={step} value={[f[k]]} aria-label={label}
            onValueChange={([v]) => onFit(id, { ...f, [k]: v }, `${k}-${id}`)} onValueCommit={commit} />
        </div>
      ))}
    </div>
  );
}

import { useCloset } from '@/state/ClosetContext.jsx';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { fitOf, CATEGORIES } from './layout.js';

export default function FitControls({ selected, onFit }) {
  const { present, commit } = useCloset();
  const itemIn = slot => present.items.find(i => i.id === present.outfit[slot]);
  const chosen = present.items.find(i => i.id === selected);
  const chosenFit = chosen && fitOf(chosen);

  return (
    <div className="grid gap-4">
      {CATEGORIES.map(slot => {
        const item = itemIn(slot);
        const f = item && fitOf(item);
        return (
          <div key={slot} className="grid gap-2">
            <Label className="capitalize">Size, {slot}: {item ? item.name : 'none'}</Label>
            <Slider min={0.2} max={3} step={0.05} disabled={!item} value={[f ? f.scale : 1]} aria-label={`Size of ${slot}`}
              onValueChange={([v]) => onFit(item.id, { ...f, scale: v }, `scale-${item.id}`)} onValueCommit={commit} />
          </div>
        );
      })}
      <div className="grid gap-2">
        <Label>Rotate: {chosen ? chosen.name : 'tap a piece first'}</Label>
        <Slider min={-180} max={180} step={1} disabled={!chosen} value={[chosenFit ? chosenFit.rotation : 0]} aria-label="Rotate"
          onValueChange={([v]) => onFit(chosen.id, { ...chosenFit, rotation: v }, `rotation-${chosen.id}`)} onValueCommit={commit} />
      </div>
    </div>
  );
}
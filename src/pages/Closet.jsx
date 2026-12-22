import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shuffle as ShuffleIcon, Loader2 } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import ItemCarousel from '@/components/ItemCarousel.jsx';
import CategoryBar from '@/components/CategoryBar.jsx';
import ItemGrid from '@/components/ItemGrid.jsx';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { wear } from '@/components/layout.js';

// Picks a random piece, avoiding the one already showing when there is a choice.
const pick = (list, currentId) => {
  const options = list.length > 1 ? list.filter(i => i.id !== currentId) : list;
  return options[Math.floor(Math.random() * options.length)];
};

export default function Closet() {
  const { present, set, commit } = useCloset();
  const [locks, setLocks] = useState({});
  const [browse, setBrowse] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(t => { clearTimeout(t); clearInterval(t); }), []);

  const rows = present.outfit.dress ? ['dress', 'shoes'] : ['top', 'bottom', 'shoes'];
  const sizes = present.outfit.dress
    ? { dress: 'flex-[3] min-h-[21rem]', shoes: 'flex-[1] min-h-[7rem]' }
    : {};

  const has = c => present.items.some(i => i.category === c);
  const reshuffle = d => {
    const canDress = has('dress'), canSeparates = has('top') || has('bottom');
    let useDress;
    if (locks.dress && d.outfit.dress) useDress = true;
    else if ((locks.top || locks.bottom) && !d.outfit.dress) useDress = false;
    else if (canDress && canSeparates) useDress = Math.random() < 0.35;
    else useDress = canDress;

    const slots = useDress ? ['dress', 'shoes'] : ['top', 'bottom', 'shoes'];
    return slots.reduce((data, c) => {
      const list = data.items.filter(i => i.category === c);
      if (locks[c] || !list.length) return data;
      return { ...data, outfit: wear(data.outfit, c, pick(list, data.outfit[c]).id) };
    }, d);
  };

  const shuffle = () => {
    if (spinning) return;
    setSpinning(true);
    const tag = `shuffle-${Date.now()}`; // one tag means one Undo step for the whole spin
    const tick = setInterval(() => set(reshuffle, tag), 90);
    const stop = setTimeout(() => {
      clearInterval(tick);
      set(reshuffle, tag);
      commit();
      setSpinning(false);
    }, 900);
    timers.current = [tick, stop];
  };

  return (
    <div className="grid min-h-full gap-4 p-4 lg:h-full lg:grid-cols-2">
      <div className="flex min-h-0 flex-col gap-1">
        {rows.map(c => (
          <ItemCarousel key={c} category={c} className={sizes[c]} locked={!!locks[c]} instant={spinning}
            onLock={() => setLocks({ ...locks, [c]: !locks[c] })} />
        ))}
      </div>
      <Card className="flex min-h-0 flex-col gap-0 py-0">
        <CardContent className="flex min-h-0 flex-1 flex-col gap-4 p-4">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={shuffle} disabled={spinning} aria-busy={spinning}>
              {spinning ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShuffleIcon className="h-4 w-4" />}
              {spinning ? 'Shuffling…' : 'Shuffle'}
            </Button>
            <Button asChild><Link to="/dress">Dress me</Link></Button>
          </div>
          <CategoryBar active={browse} onPick={setBrowse} />
          <div className="min-h-0 flex-1 overflow-auto">
            {browse ? <ItemGrid category={browse} /> : <p className="text-sm">Pick a category to browse, choose or delete pieces.</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
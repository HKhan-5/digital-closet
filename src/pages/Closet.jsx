import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shuffle as ShuffleIcon } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import ItemCarousel from '@/components/ItemCarousel.jsx';
import CategoryBar from '@/components/CategoryBar.jsx';
import ItemGrid from '@/components/ItemGrid.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { wear } from '@/components/layout.js';

export default function Closet() {
  const { present, set } = useCloset();
  const [locks, setLocks] = useState({});
  const [browse, setBrowse] = useState(null);
  const rows = present.outfit.dress ? ['dress', 'shoes'] : ['top', 'bottom', 'shoes'];
  const shuffle = () => set(d => rows.reduce((data, c) => {
    const list = data.items.filter(i => i.category === c);
    if (locks[c] || !list.length) return data;
    return { ...data, outfit: wear(data.outfit, c, list[Math.floor(Math.random() * list.length)].id) };
  }, d));
  const sizes = present.outfit.dress
  ? { dress: 'flex-[3] min-h-[21rem]', shoes: 'flex-[1] min-h-[7rem]' }
  : {};
  return (
    <div className="grid min-h-full gap-4 p-4 lg:h-full lg:grid-cols-2">
      <div className="flex min-h-0 flex-col gap-1">
        {rows.map(c => <ItemCarousel key={c} category={c} className={sizes[c]} locked={!!locks[c]} onLock={() => setLocks({ ...locks, [c]: !locks[c] })} />)}
      </div>
      <Card className="flex min-h-0 flex-col py-0 gap-0">
        <CardContent className="flex min-h-0 flex-1 flex-col gap-4 p-4">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={shuffle}><ShuffleIcon className="h-4 w-4" />Shuffle</Button>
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

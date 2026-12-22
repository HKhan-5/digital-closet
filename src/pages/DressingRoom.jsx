import { useState, useEffect } from 'react';
import { Camera, ImageDown } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import OutfitCanvas from '@/components/OutfitCanvas.jsx';
import FitControls from '@/components/FitControls.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { downloadFit } from '@/images/exportFit.js';
import { resizeImage } from '@/images/resize.js';

export default function DressingRoom() {
  const { present, set } = useCloset();
  const [selected, setSelected] = useState(null);

  // Clicking anywhere except a piece or the controls card clears the selection. Escape does too.
  useEffect(() => {
    const away = e => { if (!e.target.closest('[data-keep]')) setSelected(null); };
    const esc = e => { if (e.key === 'Escape') setSelected(null); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, []);

  const onFit = (id, fit, tag) => set(d => ({ ...d, items: d.items.map(i => i.id === id ? { ...i, fit } : i) }), tag);
  const setModel = model => set(d => ({ ...d, model }));
  return (
    <div className="grid min-h-full gap-4 p-4 lg:grid-cols-[auto_minmax(0,1fr)]">
      <OutfitCanvas className="mx-auto w-full max-w-sm lg:h-[calc(100vh-6.5rem)] lg:w-auto lg:max-w-none" selected={selected} onSelect={setSelected} onFit={onFit} />
      <Card className="h-fit" data-keep>
        <CardHeader><CardTitle>Dressing room</CardTitle></CardHeader>
        <CardContent className="grid gap-5">
          <FitControls selected={selected} onFit={onFit} />
          <Button onClick={() => downloadFit(present)}><ImageDown className="h-4 w-4" />Download photo</Button>
          <div className="grid gap-2">
            <Label htmlFor="model"><Camera className="mr-1 inline h-4 w-4" />Use a full-length photo of you</Label>
            <Input id="model" type="file" accept="image/*" onChange={async e => e.target.files[0] && setModel(await resizeImage(e.target.files[0], 1200))} />
            {present.model && <Button variant="secondary" size="sm" onClick={() => setModel(null)}>Remove my photo</Button>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

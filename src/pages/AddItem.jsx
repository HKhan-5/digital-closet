import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eraser, Undo2 } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import { resizeImage } from '@/images/resize.js';
import { cutOut } from '@/images/removeBackground.js';
import { suggest } from '@/images/suggest.js';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CATEGORIES, wear } from '@/components/layout.js';

export default function AddItem() {
  const { set } = useCloset();
  const go = useNavigate();
  const [versions, setVersions] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('top');
  const [message, setMessage] = useState('');
  const [guessing, setGuessing] = useState(false);
  const [busy, setBusy] = useState(false);
  const edited = useRef(false);
  const image = versions.at(-1);

  const run = async (task, note) => {
    setBusy(true); setMessage(note);
    try { await task(); setMessage(''); } catch (e) { setMessage(e.message); }
    setBusy(false);
  };

  const load = file => run(async () => {
    const img = await resizeImage(file);
    setVersions([img]);
    edited.current = false;
    setName('');
    setGuessing(true);
    // Runs in the background; it never overwrites what the person has already typed.
    suggest(img)
      .then(s => { if (!edited.current) { setName(s.name); setCategory(s.category); } })
      .catch(() => {})
      .finally(() => setGuessing(false));
  }, 'Reading photo…');

  useEffect(() => {
    const onPaste = e => {
      const file = [...e.clipboardData.files].find(f => f.type.startsWith('image/'));
      if (!file || busy) return;
      e.preventDefault();
      load(file);
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  });

  const save = () => {
    const id = `${category}-${Date.now()}`;
    set(d => ({ ...d, items: [...d.items, { id, name: name || category, category, image }], outfit: wear(d.outfit, category, id) }));
    go('/');
  };

  return (
    <Card className="mx-auto my-4 w-[calc(100%-2rem)] max-w-xl">
      <CardHeader><CardTitle>Add an item</CardTitle></CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="photo">Photo of the item (or paste one with Ctrl+V / Cmd+V)</Label>
          <Input id="photo" type="file" accept="image/*" disabled={busy}
            onChange={e => e.target.files[0] && load(e.target.files[0])} />
        </div>
        {image && <img src={image} alt="Preview" className="h-64 w-full rounded-md bg-stage object-contain" />}
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" disabled={!image || busy}
            onClick={() => run(async () => { const out = await cutOut(image); setVersions(v => [...v, out]); }, 'Removing background. The first time takes longer…')}>
            <Eraser className="h-4 w-4" />Remove background
          </Button>
          <Button variant="secondary" disabled={versions.length < 2 || busy} onClick={() => setVersions(v => v.slice(0, -1))}>
            <Undo2 className="h-4 w-4" />Restore background
          </Button>
        </div>
        <p role="status" className="text-sm">{message || (guessing && 'Guessing a name and category. The first time downloads a model…')}</p>
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={name} onChange={e => { edited.current = true; setName(e.target.value); }} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="cat">Category</Label>
          <Select value={category} onValueChange={v => { edited.current = true; setCategory(v); }}>
            <SelectTrigger id="cat" className="w-full capitalize"><SelectValue /></SelectTrigger>
            <SelectContent>
              {CATEGORIES.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Button disabled={!image || busy} onClick={save}>Save to closet</Button>
      </CardContent>
    </Card>
  );
}
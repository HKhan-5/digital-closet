import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eraser, Undo2, Crop } from 'lucide-react';
import { ReactCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { useCloset } from '@/state/ClosetContext.jsx';
import { resizeImage } from '@/images/resize.js';
import { cutOut } from '@/images/removeBackground.js';
import { cropImage } from '@/images/crop.js';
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
  const [cropping, setCropping] = useState(false);
  const [crop, setCrop] = useState();
  const [done, setDone] = useState();
  const edited = useRef(false); // true once the person has chosen a category themselves
  const shown = useRef(null);
  const image = versions.at(-1);

  const run = async (task, note) => {
    setBusy(true); setMessage(note);
    try { await task(); setMessage(''); } catch (e) { setMessage(e.message); }
    setBusy(false);
  };

  const load = file => run(async () => {
    const img = await resizeImage(file);
    setVersions([img]);
    setCropping(false);
    setName('');
    edited.current = false;
    setGuessing(true);
    // Guesses the category in the background; it never overrides a choice the person made.
    suggest(img)
      .then(s => { if (!edited.current) setCategory(s.category); })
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

        {image && (cropping
          ? <ReactCrop crop={crop} onChange={c => setCrop(c)} onComplete={c => setDone(c)}>
              <img ref={shown} src={image} alt="Drag to choose the part to keep" className="max-h-96 bg-stage" />
            </ReactCrop>
          : <img src={image} alt="Preview" className="h-64 w-full rounded-md bg-stage object-contain" />)}

        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" disabled={!image || busy}
            onClick={() => { setCrop(undefined); setDone(undefined); setCropping(!cropping); }}>
            <Crop className="h-4 w-4" />{cropping ? 'Cancel crop' : 'Crop'}
          </Button>
          {cropping && (
            <Button disabled={!done?.width || busy}
              onClick={() => run(async () => {
                const out = await cropImage(image, done, shown.current);
                setVersions(v => [...v, out]);
                setCropping(false);
              }, 'Cropping…')}>
              Apply crop
            </Button>
          )}
          <Button variant="secondary" disabled={!image || busy || cropping}
            onClick={() => run(async () => { const out = await cutOut(image); setVersions(v => [...v, out]); }, 'Removing background. The first time takes longer…')}>
            <Eraser className="h-4 w-4" />Remove background
          </Button>
          <Button variant="secondary" disabled={versions.length < 2 || busy || cropping} onClick={() => setVersions(v => v.slice(0, -1))}>
            <Undo2 className="h-4 w-4" />Undo last edit
          </Button>
        </div>

        <p role="status" className="text-sm">{message || (guessing && 'Guessing the category. The first time downloads a model…')}</p>

        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={name} onChange={e => setName(e.target.value)} />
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
import { useState } from 'react';
import { useCloset, EMPTY } from '@/state/ClosetContext.jsx';
import { exportBackup, importBackup } from '@/db/backup.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';

export default function BackupMenu() {
  const { present, set } = useCloset();
  const [message, setMessage] = useState('');
  const load = merge => async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = await importBackup(file);
      set(d => {
        if (!merge) return { ...EMPTY, ...data, theme: data.theme || d.theme };
        const have = new Set(d.items.map(i => i.id));
        return { ...d, items: [...d.items, ...data.items.filter(i => !have.has(i.id))] };
      });
      setMessage('Closet imported.');
    } catch (err) { setMessage(err.message); }
  };
  return (
    <div className="grid gap-3">
      <Button onClick={() => exportBackup(present)}>Export closet (.zip)</Button>
      <div className="grid gap-1"><Label htmlFor="imp-replace">Replace my closet with a zip</Label><Input id="imp-replace" type="file" accept=".zip" onChange={load(false)} /></div>
      <div className="grid gap-1"><Label htmlFor="imp-merge">Add clothes from a zip</Label><Input id="imp-merge" type="file" accept=".zip" onChange={load(true)} /></div>
      <p role="status" className="text-sm">{message}</p>
    </div>
  );
}

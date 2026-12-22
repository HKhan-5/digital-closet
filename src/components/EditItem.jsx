import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label.jsx';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover.jsx';
import { CATEGORIES, wear } from './layout.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function EditItem({ item }) {
  const { set } = useCloset();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(item.name);
  const [category, setCategory] = useState(item.category);

  const save = () => {
    set(d => {
      const worn = Object.values(d.outfit).includes(item.id);
      const outfit = Object.fromEntries(Object.entries(d.outfit).filter(([, v]) => v !== item.id));
      return {
        ...d,
        // A new category means a new starting position, so the old one is dropped.
        items: d.items.map(i => i.id === item.id
          ? { ...i, name, category, fit: category === i.category ? i.fit : undefined } : i),
        outfit: worn ? wear(outfit, category, item.id) : outfit,
      };
    });
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button size="sm" variant="ghost" aria-label={`Edit ${item.name}`}><Pencil className="h-4 w-4" /></Button>
      </PopoverTrigger>
      <PopoverContent className="grid gap-3">
        <div className="grid gap-1"><Label htmlFor={`n-${item.id}`}>Name</Label>
          <Input id={`n-${item.id}`} value={name} onChange={e => setName(e.target.value)} /></div>
        <div className="grid gap-1"><Label htmlFor={`c-${item.id}`}>Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="cat" className="w-full capitalize"><SelectValue /></SelectTrigger>
            <SelectContent>
                {CATEGORIES.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={save}>Save</Button>
      </PopoverContent>
    </Popover>
  );
}

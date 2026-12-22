import { useCloset } from '@/state/ClosetContext.jsx';
import { THEMES } from '@/themes.js';
import { resizeImage } from '@/images/resize.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';

export default function ThemePanel() {
  const { present, set, commit } = useCloset();
  const t = present.theme;
  const change = (patch, tag) => set(d => ({ ...d, theme: { ...d.theme, ...patch } }), tag);
  const colours = [['accent', 'Button colour'], ['panel', 'Panel colour'], ['stage', 'Clothes backdrop']];
  if ((t.background ?? 'leopard') === 'color') colours.push(['page', 'Page colour']);
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-2 gap-2">
        {Object.values(THEMES).map(x => (
          <Button key={x.name} size="sm" variant={t.name === x.name ? 'default' : 'secondary'} className="capitalize" onClick={() => set(d => ({ ...d, theme: x }))}>{x.name}</Button>
        ))}
        <Button size="sm" variant={t.name === 'custom' ? 'default' : 'secondary'} onClick={() => change({ name: 'custom' })}>Custom</Button>
      </div>
      {colours.map(([k, label]) => (
        <div key={k} className="flex items-center justify-between gap-2">
          <Label htmlFor={`c-${k}`}>{label}</Label>
          <Input id={`c-${k}`} type="color" className="h-8 w-14 p-1" value={t[k] ?? '#ffffff'} onChange={e => change({ [k]: e.target.value }, k)} onBlur={commit} />
        </div>
      ))}
      {t.name === 'custom' && (
        <>
          <div className="grid gap-1">
            <Label htmlFor="bg-file">Background picture</Label>
            <Input id="bg-file" type="file" accept="image/*" onChange={async e => e.target.files[0] && change({ background: await resizeImage(e.target.files[0], 1600) })} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button size="sm" variant="secondary" onClick={() => change({ background: 'leopard' })}>Leopard picture</Button>
            <Button size="sm" variant="secondary" onClick={() => change({ background: 'color' })}>Plain colour</Button>
          </div>
        </>
      )}
    </div>
  );
}

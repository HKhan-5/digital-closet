import { loadImage } from './resize.js';
import { STAGE, ORDER, fitOf } from '../components/layout.js';

export function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export async function downloadFit({ items, outfit, model, theme }) {
  const c = document.createElement('canvas');
  c.width = STAGE.w * 2;
  c.height = STAGE.h * 2;
  const g = c.getContext('2d');
  g.scale(2, 2);
  g.fillStyle = theme.stage;
  g.fillRect(0, 0, STAGE.w, STAGE.h);
  const cover = async (src, fit) => {
    const img = await loadImage(src);
    const k = fit(STAGE.w / img.width, STAGE.h / img.height);
    g.drawImage(img, (STAGE.w - img.width * k) / 2, (STAGE.h - img.height * k) / 2, img.width * k, img.height * k);
  };
  if (model) await cover(model, Math.min);
  for (const slot of ORDER) {
    const item = items.find(i => i.id === outfit[slot]);
    if (!item) continue;
    const img = await loadImage(item.image);
    const f = fitOf(item);
    const w = STAGE.item * f.scale;
    const h = w * img.height / img.width;
    g.save();
    g.translate(f.x, f.y);
    g.rotate(f.rotation * Math.PI / 180);
    g.drawImage(img, -w / 2, -h / 2, w, h);
    g.restore();
  }
  c.toBlob(b => download(b, 'my-fit.png'));
}

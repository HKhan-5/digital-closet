import JSZip from 'jszip';
import yaml from 'js-yaml';
import { download } from '../images/exportFit.js';
import { toDataURL } from '../images/resize.js';

export async function exportBackup(data) {
  const zip = new JSZip();
  const put = (name, url) => {
    if (!url) return null;
    const [head, body] = url.split(',');
    const path = `images/${name}.${head.match(/image\/(\w+)/)[1]}`;
    zip.file(path, body, { base64: true });
    return path;
  };
  const doc = {
    version: 1,
    items: data.items.map(i => ({ ...i, image: put(i.id, i.image) })),
    outfit: data.outfit,
    model: put('model', data.model),
    theme: { ...data.theme, background: data.theme.background?.startsWith('data:') ? put('background', data.theme.background) : data.theme.background },
  };
  zip.file('closet.yaml', yaml.dump(doc));
  download(await zip.generateAsync({ type: 'blob' }), 'my-closet.zip');
}

export async function importBackup(file) {
  const zip = await JSZip.loadAsync(file);
  const entry = zip.file('closet.yaml');
  if (!entry) throw new Error('No closet.yaml in that zip.');
  const doc = yaml.load(await entry.async('string'));
  if (doc?.version !== 1 || !Array.isArray(doc.items)) throw new Error('That is not a closet backup.');
  const read = async path => {
    if (!path) return null;
    const f = zip.file(path);
    if (!f) throw new Error(`Missing picture: ${path}`);
    const type = path.split('.').pop();
    return toDataURL(new Blob([await f.async('arraybuffer')], { type: `image/${type}` }));
  };
  return {
    items: await Promise.all(doc.items.map(async i => ({ ...i, image: await read(i.image) }))),
    outfit: doc.outfit || {},
    model: await read(doc.model),
    theme: doc.theme && { ...doc.theme, background: doc.theme.background?.startsWith('images/') ? await read(doc.theme.background) : doc.theme.background },
  };
}

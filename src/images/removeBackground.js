import { toDataURL } from './resize.js';

export async function cutOut(dataUrl) {
  const { removeBackground } = await import('@imgly/background-removal');
  const blob = await (await fetch(dataUrl)).blob();
  return toDataURL(await removeBackground(blob));
}

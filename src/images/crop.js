import { loadImage } from './resize.js';

// `box` is the crop in on-screen pixels, `shown` is the <img> element it was drawn on.
export async function cropImage(dataUrl, box, shown) {
  const img = await loadImage(dataUrl);
  const kx = img.width / shown.clientWidth;
  const ky = img.height / shown.clientHeight;
  const c = document.createElement('canvas');
  c.width = Math.round(box.width * kx);
  c.height = Math.round(box.height * ky);
  c.getContext('2d').drawImage(img, box.x * kx, box.y * ky, box.width * kx, box.height * ky, 0, 0, c.width, c.height);
  return c.toDataURL('image/png');
}
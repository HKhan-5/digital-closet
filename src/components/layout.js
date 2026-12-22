export const STAGE = { w: 360, h: 600, item: 200 };
export const CATEGORIES = ['top', 'bottom', 'dress', 'shoes', 'extra'];
export const ORDER = ['shoes', 'bottom', 'dress', 'top', 'extra']; // back to front
const Y = { top: 200, bottom: 350, dress: 270, shoes: 530, extra: 90 };
export const fitOf = item => item.fit || { x: STAGE.w / 2, y: Y[item.category], scale: 1, rotation: 0 };

// A dress replaces the top and bottom, and the other way round.
export function wear(outfit, category, id) {
  const next = { ...outfit, [category]: id };
  if (category === 'dress') { delete next.top; delete next.bottom; }
  if (category === 'top' || category === 'bottom') delete next.dress;
  return next;
}

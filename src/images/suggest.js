// [what it's called, which category it goes in]. Add or remove rows to tune it.
const OPTIONS = [
  ['t-shirt', 'top'], ['blouse', 'top'], ['sweater', 'top'], ['hoodie', 'top'], ['jacket', 'top'],
  ['blazer', 'top'], ['coat', 'top'], ['cardigan', 'top'], ['tank top', 'top'],
  ['jeans', 'bottom'], ['trousers', 'bottom'], ['shorts', 'bottom'], ['skirt', 'bottom'], ['leggings', 'bottom'],
  ['dress', 'dress'], ['jumpsuit', 'dress'],
  ['sneakers', 'shoes'], ['boots', 'shoes'], ['heels', 'shoes'], ['sandals', 'shoes'], ['flats', 'shoes'],
  ['handbag', 'extra'], ['hat', 'extra'], ['scarf', 'extra'], ['sunglasses', 'extra'], ['belt', 'extra'], ['necklace', 'extra'],
];
let classifier;

export async function suggest(dataUrl) {
  const { pipeline } = await import('@huggingface/transformers');
  classifier ??= await pipeline('zero-shot-image-classification', 'Xenova/clip-vit-base-patch32');
  const [best] = await classifier(dataUrl, OPTIONS.map(o => o[0]));
  const [name, category] = OPTIONS.find(o => o[0] === best.label);
  return { name: name[0].toUpperCase() + name.slice(1), category };
}
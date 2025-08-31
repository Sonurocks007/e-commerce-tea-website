import { Product } from "../redux/slices/productSlice";

export function getFilterOptions(products: Product[]) {
  const collections = new Set<string>();
  const origins = new Set<string>();
  const flavors = new Set<string>();
  const qualities = new Set<string>();
  const caffeine = new Set<string>();
  const allergens = new Set<string>();
  let organicAvailable = false;

  products.forEach((p) => {
    p.collections?.forEach((c) => collections.add(c));
    p.origin?.forEach((o) => origins.add(o));
    p.flavor?.forEach((f) => flavors.add(f));
    p.qualities?.forEach((q) => qualities.add(q));
    if (p.caffeine) caffeine.add(p.caffeine);
    p.allergens?.forEach((a) => allergens.add(a));
    if (p.organic) organicAvailable = true;
  });

  return [
    { title: "COLLECTION", options: Array.from(collections) },
    { title: "ORIGIN", options: Array.from(origins) },
    { title: "FLAVOUR", options: Array.from(flavors) },
    { title: "QUALITIES", options: Array.from(qualities) },
    { title: "CAFFEINE", options: Array.from(caffeine) },
    { title: "ALLERGENS", options: Array.from(allergens) },
    ...(organicAvailable ? [{ title: "ORGANIC", options: ["Yes"] }] : []),
  ];
}

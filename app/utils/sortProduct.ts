import { Product } from "./product";


const extractPrice = (priceStr: string): number => {
  return parseFloat(priceStr.replace(/[^0-9.]/g, ""));
};

export const sortProducts = (items: Product[], sortType: string): Product[] => {
  const sorted = [...items]; 

  switch (sortType) {
    case "low-to-high":
      sorted.sort((a, b) => extractPrice(a.price) - extractPrice(b.price));
      break;
    case "high-to-low":
      sorted.sort((a, b) => extractPrice(b.price) - extractPrice(a.price));
      break;
    case "a-to-z":
      sorted.sort((a, b) => a.name[0].localeCompare(b.name[0]));
      break;
    case "z-to-a":
      sorted.sort((a, b) => b.name[0].localeCompare(a.name[0]));
      break;
    default:
      break;
  }

  return sorted;
};

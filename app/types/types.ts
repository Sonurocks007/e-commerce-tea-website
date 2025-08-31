export interface TotalProduct {
  _id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
  collections: string[];
  origin: string[];
  flavor: string[];
  qualities: string[];
  caffeine: string;
  allergens: string[];
  organic: boolean;
  __v: number;
}

export interface product {
  _id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
}
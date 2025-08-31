"use client";
import { ArrowLeft, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import {ProductCard} from "../components";
import {ProductFilter} from "../components";
import { Montserrat } from "next/font/google";
import { MobileFilterDrawer } from "../components";
// import { sortProducts } from "../utils/sortProduct";
// import { Product } from "../utils/product";
import { useAppDispatch } from "../hooks/hook";
import { useAppSelector } from "../hooks/hook";
import { RootState } from "../redux/store";
import { fetchProducts } from "../redux/slices/productSlice";
import { useEffect } from "react";
// import { TotalProduct } from "../types/types";
import { product } from "../types/types";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
});

// const products: Product[] = [
//   {
//     id: 1,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger1.jpg",
//   },
//   {
//     id: 2,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.80 / 50 g",
//     image: "/images/ceylonginger2.jpg",
//   },
//   {
//     id: 3,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger3.jpg",
//   },
//   {
//     id: 4,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger4.jpg",
//   },
//   {
//     id: 5,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger5.jpg",
//   },
//   {
//     id: 6,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger6.jpg",
//   },
//   {
//     id: 7,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger7.jpg",
//   },
//   {
//     id: 8,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger8.jpg",
//   },
//   {
//     id: 9,
//     name: ["Ceylon Ginger", "Cinnamon chai tea"],
//     price: "€4.85 / 50 g",
//     image: "/images/ceylonginger9.jpg",
//   },
// ];

export default function CollectionsPage() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const totalProduct = useAppSelector(
    (state: RootState) => state.products.items
  );

   const productsForCard: product[] = totalProduct.map((p) => ({
    _id: p._id,
    name: p.name,
    price: typeof p.price === "string" ? parseFloat(p.price) : p.price,
    weight: p.weight,
    image: p.image,
  }));
  console.log(totalProduct);

  const [sort, setSort] = useState("featured");
  // const sortedProducts = sortProducts(totalProduct, sort);

  return (
    <main className={`${montserrat.className} mx-auto py-4`}>
      <div className="w-full h-64 relative">
        <Image
          src="/images/collectionspagehome.jpg"
          fill
          alt="Tea Banner"
          className="object-cover"
        />
        <div className="w-full flex flex-row justify-between absolute top-4 z-10 md:hidden">
          <ArrowLeft size={30} className="text-white" />
          <h1 className="text-white text-2xl">Chai</h1>
          <MobileFilterDrawer />
        </div>
      </div>

      <div>
        <p className="text-sm text-[#282828] py-8 px-6 md:px-16">
          HOME / COLLECTIONS / CHAI
        </p>
      </div>

      <div className="flex gap-8 px-6 md:px-16">
        <aside className="w-1/5 hidden md:block">
          <ProductFilter />
        </aside>

        <section className="flex-1">
          <div>
            <div className="hidden md:flex justify-end items-center mb-6 relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none py-1 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] border rounded px-3"
              >
                <option value="featured">Sort by</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
                <option value="high-to-low">Newest</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 pointer-events-none" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {productsForCard.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

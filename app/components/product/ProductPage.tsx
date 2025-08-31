"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { Globe, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/app/ui";
import SteeperSection from "./SteeperSection";
import YouMayAlsoLike from "./YouMayAlsoLike";
import { useState } from "react";
import { products } from "@/app/utils/product";
import { useCart } from "@/app/context/CartContext";
import Bag from "./Bag";
import { MdRedeem } from "react-icons/md";
import { PiLeaf } from "react-icons/pi";
import { Prosto_One } from "next/font/google";

const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function ProductPage() {
  const params = useParams();
  const productId = parseInt(
    Array.isArray(params.id) ? params.id[0] : params.id || "0"
  );

  const product = products.find((p) => p.id === productId) || products[0];

  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selected, setSelected] = useState(0);

  const variants = [
    { label: "50 g bag", image: "/images/variant1.png" },
    { label: "100 g bag", image: "/images/variant1.png" },
    { label: "170 g bag", image: "/images/variant2.png" },
    { label: "250 g bag", image: "/images/variant1.png" },
    { label: "1 kg bag", image: "/images/variant1.png" },
    { label: "Sampler", image: "/images/variant3.png" },
  ];

  const rawPrice = product.price;
  const cleanPrice = rawPrice.split("/")[0].trim();

  return (
    <div className="bg-white relative">
      <div className="py-8 flex items-center justify-between relative px-6 md:px-12 lg:px-12 xl:px-12">
        <div>
          <p className="text-[14px] text-[#282828] uppercase tracking-wide hidden sm:block">
            HOME / COLLECTIONS / CHAI / {product.name.join(" ").toUpperCase()}
          </p>
        </div>
        <div className="hidden sm:block">
          <button onClick={() => setIsDrawerOpen(true)}>
            <ShoppingBag className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>

      <section className="w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 md:px-12 lg:px-12 xl:px-12">
        <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[507px] bg-[#D9D9D9]">
          <Image
            src={product.image}
            alt={product.name[0]}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-col w-full gap-6 px-0 sm:px-6 lg:px-12">
          <h1
            className={`${prostoOne.className} text-xl sm:text-2xl md:text-[36px] font-semibold text-[#282828]`}
          >
            {product.name.join(" ")}
          </h1>

          <div className="flex flex-wrap gap-6 text-sm sm:text-base text-gray-700">
            <div className="flex items-center gap-x-2">
              <Globe size={16} />
              <span>Origin: Iran</span>
            </div>
            <div className="flex items-center gap-x-2">
              <MdRedeem size={16} />
              <span>Organic</span>
            </div>
            <div className="flex items-center gap-x-2">
              <PiLeaf size={17} />
              <span>Vegan</span>
            </div>
          </div>

          <p
            className={`${prostoOne.className} text-2xl sm:text-3xl md:text-[36px] text-[#282828]`}
          >
            {cleanPrice}
          </p>

          <div>
            <h3 className="font-medium text-gray-800 mb-2">Variants</h3>
            <div className="flex flex-wrap md:flex-nowrap lg:flex-nowrap xl:flex-nowrap gap-4 sm:gap-6">
              {variants.map((variant, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelected(idx)}
                  className={`flex flex-col items-center justify-center w-[84px] h-[101px] py-3 transition ${
                    selected === idx ? "border border-yellow-500" : ""
                  }`}
                >
                  <div className="w-[37px] h-[54px] relative">
                    <Image
                      src={variant.image}
                      alt={variant.label}
                      width={37}
                      height={54}
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[12px] sm:text-[14px] text-gray-700 mt-1 whitespace-nowrap">
                    {variant.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center border rounded px-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-2 py-1"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-2 py-1"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <Button
              onClick={() =>
                addToCart({
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  quantity,
                  variantLabel: variants[selected].label,
                })
              }
              className="bg-[#282828] text-white px-6 py-2 hover:bg-black text-sm sm:text-base"
            >
              ADD TO BAG
            </Button>
          </div>
        </div>
      </section>

      <div className="py-6">
        <SteeperSection />
      </div>
      <YouMayAlsoLike />

      <Bag isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
}

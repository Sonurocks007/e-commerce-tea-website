"use client";

import Image from "next/image";
import { products } from "@/app/utils/product";
import { Prosto_One } from "next/font/google";

const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function SuggestedItem() {
  return (
    <div className="w-full px-6 md:px-12 lg:px-12 xl:px-12 py-10">
      <h2 className={`${prostoOne.className} text-center text-2xl font-semibold  mb-10`}>
       Suggested items base on your order
      </h2>

      <div className="flex flex-wrap justify-center gap-8 text-[14px]">
        {products.slice(2, 5).map((item) => {
          const [priceValue, perUnit] = item.price.split("/");

          return (
            <div
              key={item.id}
              className="text-center space-y-3 w-full sm:w-1/2 lg:w-1/3 max-w-[220px]"
            >
              <div className="relative w-full h-56 rounded-lg overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name.join(" ")}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="text-center">
                {item.name.map((n, idx) => (
                  <p key={idx}>{n}</p>
                ))}
              </div>

              <p>
                <span className="font-semibold">{priceValue.trim()}</span> /
                {perUnit.trim()}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client"

import { Prosto_One } from "next/font/google";
import Image from "next/image";
interface OurCollectionProps {
  collections: { _id: string; name: string; image: string }[];
}


// const collections = [
//   { name: "BLACK TEA", image: "/images/blacktea.jpg" },
//   { name: "GREEN TEA", image: "/images/greentea.jpg" },
//   { name: "WHITE TEA", image: "/images/whitetea.jpg" },
//   { name: "MATCHA", image: "/images/matcha.jpg" },
//   { name: "HERBAL TEA", image: "/images/herbaltea.jpg" },
//   { name: "CHAI", image: "/images/chai.jpg" },
//   { name: "OOLONG", image: "/images/oolong.jpg" },
//   { name: "ROOIBOS", image: "/images/rooibos.jpg" },
//   { name: "TEAWARE", image: "/images/teaware.jpg" },
// ];


const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function OurCollection({ collections }: OurCollectionProps) {


  return (
    <section id="tea-collections" className="bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-12">
        <h2 className={`${prostoOne.className} text-xl md:text-2xl font-bold text-center mb-10`}>Our Collections</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4">
  {collections.map((item, index) => (
    <div key={index} className="flex flex-col items-center">
      
      <div className="w-full aspect-square relative">
        <Image
          src={item.image} //||"/images/blacktea.jpg"
          alt={item.name}
          fill
          className="object-cover "
        />
      </div>

      <p className="mt-3 text-xs sm:text-sm md:text-base font-medium uppercase tracking-wide text-center">
        {item.name}
      </p>
    </div>
  ))}
</div>

      </div>
    </section>
  );
}

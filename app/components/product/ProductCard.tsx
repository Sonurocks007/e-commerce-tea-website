import Image from "next/image";
import { Montserrat } from "next/font/google";
// import { useSelector } from "react-redux";
// import { RootState } from "@/app/redux/Store";

import { product, } from "@/app/types/types";

interface ProductCardProps {
  product: product;
}




// interface ProductCardProps {
//   product: {
//     id: number;
//     name: string[];
//     price: string;
//     image: string;
//   };
// }


const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
});

export default function ProductCard({ product }: ProductCardProps) {
  
  // console.log("hii")
  
  // const [amount, unit] = product.price.split(" / ");

  return (
    <div className={`${montserrat.className} text-center mb-5`}>
      <div className="aspect-square relative mb-3">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

     <div className="space-y-1">
        <h3 className="text-sm font-medium text-gray-800 leading-snug">
          {product.name}
        </h3>
      </div>

      <p className="text-gray-700 text-sm mt-1">
        <span className="font-bold">{product.price}</span> / {product.weight}
      </p>
    </div>
  );
}

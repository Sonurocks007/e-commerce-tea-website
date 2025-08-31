import ProductPage from "@/app/components/product/ProductPage";
import { Providers } from "@/app/Providers";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
});

export default function Page() {
  return (
    <Providers>
      <div  className={montserrat.className}>
        <ProductPage />
      </div>
    </Providers>
  );
}

import Image from "next/image";
import { Button } from "@/app/ui";
import { Prosto_One } from "next/font/google";

const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row md:gap-16 items-start py-6 md:mb-8 lg:mb-8 xl:mb-8 gap-6">
      <div className="relative w-full md:w-[400px] lg:w-[500px] xl:w-[600px] h-[300px] sm:h-[350px] md:h-[440px] lg:h-[450px] xl:h-[500px] ">
        <Image
          src="/images/tea-heroimage.jpg"
          alt="Different types of teas"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center w-full pl-4 md:w-[400px] lg:w-[500px] xl:w-[600px] h-[300px] sm:h-[350px] md:h-[440px] lg:h-[450px] xl:h-[500px] ">
        <h1 className={`${prostoOne.className} text-lg sm:text-xl lg:text-2xl font-bold mb-4 `}>
          Every day is unique, <br /> just like our tea
        </h1>

        <p className="text-gray-600 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] mb-2">
          Lorem ipsum dolor sit amet consectetur. Orci nibh <br/> nullam risus
          adipiscing odio. Neque lacus nibh eros <br/> in.
        </p>
        <p className="text-gray-600 mb-6 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
           Lorem ipsum dolor sit amet consectetur. Orci nibh <br/> nullam risus
          adipiscing odio. Neque lacus nibh eros <br/> in.
        </p>

        <Button className="h-9 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] bg-black text-white w-48 mb-4">
          BROWSE TEAS
        </Button>
      </div>

    </section>
  );
}

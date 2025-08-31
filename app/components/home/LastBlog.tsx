"use client";
import Image from "next/image";
import { Prosto_One } from "next/font/google";
const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});


export default function LastBlog() {
  return (
    <section id="blog" className="bg-[#F4F4F4] px-6 md:px-6 lg:px-12 xl:px-12 py-8">
      <div className="max-w-7xl mx-auto">
        <h2 className={`${prostoOne.className} text-xl md:text-2xl font-semibold text-center mb-7`}>
          Last Blog Posts
        </h2>

        <div className="grid grid-cols-2  md:grid-cols-4 gap-4 sm:gap-0">
          <div className="relative w-full h-80 ">
            <Image
              src="/images/blogimg1.jpg"
              alt="HOW TO STEEP TEA LIKE A PRO"
              fill
              className="object-cover "
            />
          </div>

          <div className="flex flex-col justify-between  h-80  px-6 md:px-2 lg:px-4 py-1 bg-[F4F4F4]">
            <h3 className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] font-semibold  mt-0">
              HOW TO STEEP TEA <br/> LIKE A PRO
            </h3>
            <p className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] text-gray-600 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. In
              dictum non consectetur a erat nam at. Risus nec feugiat in
              fermentum posuere urna nec tincidunt praesent.
            </p>
            <a
              href="#"
              className="text-[10px] mb-2 pl-2 md:text-sm xl:text-[14px] 3xl:text-[21px] text-gray-800 hover:underline"
            >
              READ MORE
            </a>
          </div>

          <div className="relative w-full  h-80 ">
            <Image
              src="/images/blogimg2.jpg"
              alt="ALL ABOUT TEA AROMAS"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between  bg-[F4F4F4] h-80 md:px-3 lg:px-4 xl:px-6 px-6 py-1  ">
            <h3 className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] font-semibold ">
              ALL ABOUT TEA <br/> AROMAS
            </h3>
            <p className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] text-gray-600 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. In
              dictum non consectetur a erat nam at. Risus nec feugiat in
              fermentum posuere urna nec tincidunt praesent.
            </p>
            <a
              href="#"
              className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] mb-2 pl-2 text-gray-800 hover:underline"
            >
              READ MORE 
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

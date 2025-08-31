"use client";
import Image from "next/image";
import { Button } from "@/app/ui";

export default function Wholesalers() {
  return (
    <section className="bg-white px-6 md:px-4 lg:px-12 xl:px-12 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="px-6">
          <h2 className="text-xl md:text-xl font-bold mb-4">
            FOR WHOLESALERS
          </h2>
          <p className=" text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] text-gray-700 mb-6">
            We offer loose tea leaves of the best quality <br/> for your business. With
            a choice of more <br/> than 450 different kinds of loose tea, we can <br/> make a
            sophisticated selection that fits <br/> exactly in your kind of
            establishment.
          </p>
          <div className="flex items-center justify-center bg-white border border-black w-60 h-9  ">
            <Button className=" text-center text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">GET A FREE CONSULTATION</Button>
          </div>
        </div>
        <div className="relative w-full h-[500px] ">
          <Image
            src="/images/teacup.jpg"
            alt="Tea cup with teabags"
            fill
            className="object-cover"
            priority
          />
        </div>

       
      </div>
    </section>
  );
}

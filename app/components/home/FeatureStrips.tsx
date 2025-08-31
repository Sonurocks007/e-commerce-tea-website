import { CupSoda, Gift, Truck, Tag } from "lucide-react";
import { Button } from "@/app/ui";

export default function FeatureStrips() {
  return (
    <section className="bg-[#f4f4f4] px-4 sm:px-6 md:px-12 py-6 md:py-10">
      <div className="w-full mx-auto flex flex-col items-start ">
        <div className="flex justify-between items-start flex-wrap w-full mb-6 md:mb-8 font-normal sm:font-semibold">
          <div className="flex items-center  gap-1">
            <CupSoda className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800 font-semibold" />
            <span className="text-[10px] sm:text-sm md:text-[14px] xl:text-[16px] whitespace-normal md:whitespace-nowrap text-start">
              450+ KIND OF LOOSE TEA
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Gift className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800 font-semibold" />
            <span className="text-[10px] sm:text-sm md:text-[14px] xl:text-[16px] whitespace-normal md:whitespace-nowrap text-start">
              CERTIFICATED ORGANIC TEAS
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800 font-semibold" />
            <span className="text-[10px] sm:text-sm md:text-[14px] xl:text-[16px] whitespace-normal md:whitespace-nowrap text-start">
              FREE DELIVERY
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Tag className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800 font-semibold" />
            <span className="text-[10px] sm:text-sm md:text-[14px] xl:text-[16px] whitespace-normal md:whitespace-nowrap text-start">
              SAMPLE FOR ALL TEAS
            </span>
          </div>
        </div>

       <div className="flex w-full justify-center ">
         <Button className=" text-[#282828] border border-black px-6 sm:px-8 py-2 text-[10px] sm:text-sm md:text-[14px] xl:text-[16px]">
          LEARN MORE
        </Button>
       </div>
      </div>
    </section>
  );
}

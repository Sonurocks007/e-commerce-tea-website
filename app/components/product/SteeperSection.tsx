"use client";

import { Thermometer, Droplet } from "lucide-react";
import { FaCircle } from "react-icons/fa6";
import { GrAlarm } from "react-icons/gr";

export default function SteeperSection() {
  return (
    <div className="w-full mx-auto px-6 md:px-12 lg:px-12 xl:px-12 py-6 bg-[#F4F4F4]">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div className="space-y-4 w-full md:w-1/2 md:pl-12">
          <h2 className="text-xl font-medium text-[#282828]">
            Steeping instructions
          </h2>
          <ul className="space-y-3 text-[14px] text-gray-700">
            <li className="flex items-center gap-2">
              <Droplet className="w-4 h-4 text-gray-500" />
              <span>Serving Size: 2 tsp per cup, 6 tsp per pot</span>
            </li>
            <li className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-gray-500" />
              <span>Water Temperature: 100°C</span>
            </li>
            <li className="flex items-center gap-2">
              <GrAlarm className="w-4 h-4 text-gray-500" />
              <span>Steeping Time: 3 – 5 minutes</span>
            </li>
            <li className="flex items-center gap-2">
              <FaCircle className="w-4 h-4 text-[#BC575F]" />
              <span>Color after 3 minutes</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4 text-[14px] w-full md:w-1/2">
          <h2 className="font-medium text-[#282828] px-0 md:px-4 text-2xl md:text-[32px]">
            About this tea
          </h2>

          <div className="flex  items-start sm:items-center justify-between sm:space-x-4 sm:divide-x divide-gray-300 px-0 md:px-4 gap-4 sm:gap-0">
            <div className="flex-1 text-left">
              <p className="font-medium">Flavor</p>
              <p>Spicy</p>
            </div>
            <div className="flex-1 text-left sm:text-center">
              <p className="font-medium">Qualities</p>
              <p>Smoothing</p>
            </div>
            <div className="flex-1 text-left sm:text-center">
              <p className="font-medium">Caffeine</p>
              <p>Medium</p>
            </div>
            <div className="flex-1 text-left sm:text-center">
              <p className="font-medium">Allergens</p>
              <p>Nuts-free</p>
            </div>
          </div>

          <div className="pt-4 px-0 md:px-4">
            <p className="font-medium">Ingredient</p>
            <p className="text-gray-700 text-sm">
              Black Ceylon tea, Green tea, Ginger root, Cloves, Black pepper,{" "}
              <br />
              Cinnamon sticks, Cardamom, Cinnamon pieces.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

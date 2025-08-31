"use client";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Montserrat } from "next/font/google";
import { FaToggleOff } from "react-icons/fa6";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
});

const filterData = [
  {
    title: "COLLECTIONA",
    options: [
      "Black teas",
      "Green teas",
      "White teas",
      "Chai",
      "Matcha",
      "Herbal teas",
      "Oolong",
      "Rooibos",
      "Teaware",
    ],
  },
  {
    title: "ORIGIN",
    options: ["India", "Japan", "Iran", "South Africa"],
  },
  {
    title: "FLAVOUR",
    options: [
      "Spicy",
      "Sweet",
      "Citrus",
      "Smooth",
      "Fruity",
      "Floral",
      "Grassy",
      "Minty",
      "Bitter",
      "Creamy",
    ],
  },
  {
    title: "QUALITIES",
    options: ["Detox", "Energy", "Relax", "Digestion"],
  },
  {
    title: "CAFFINE",
    options: [
      "No Caffeine",
      "Low Caffeine",
      "Medium Caffeine",
      "High Caffeine",
    ],
  },
  {
    title: "ALERGIES",
    options: ["Lactose-free", "Gluten-free", "Nut-free", "Soy-free"],
  },
];

export default function ProductFilter() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const toggleSection = (title: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <div
      className={`${montserrat.className} text-[#282828]  text-sm md:text-[12px] xl:text-[15px] 3xl:text-[21px] `}
    >
      {filterData.map(({ title, options }) => (
        <div key={title}  >
          <div className="w-[216px] my-4">
            <div className="flex justify-between items-center">
            <h3 className="font-medium ">{title}</h3>
            
            <button onClick={() => toggleSection(title)} className="">
              {expandedSections[title] ? <Minus size={20} /> : <Plus size={20} />}
            </button>
          </div>
          </div>
           
          <div>
            <div className=" ml-4 w-2/3 border-t border-gray-400 " />
            {expandedSections[title] && (
            <ul className="space-y-1 mt-4">
              {options.map((item) => (
                <li key={item}>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    {item}
                  </label>
                </li>
              ))} 
            </ul>   
          )}
          </div>
        </div>
        
      ))}

      <div className="flex items-center mt-3 mb-3">
        
          <p className="text-[#282828]  text-[10px] md:text-[12px] xl:text-[15px] 3xl:text-[21px]">Organic</p>
          <FaToggleOff className=" h-3 md:h-4 w-9"/>
        
      </div>
    </div>
  );
}

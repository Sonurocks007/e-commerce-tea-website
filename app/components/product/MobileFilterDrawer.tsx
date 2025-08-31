"use client";
import { useState, useEffect } from "react";
import { X, ChevronDown } from "lucide-react";
import ProductFilter from "./productFilter";

export default function MobileFilterDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1 text-white text-lg rounded"
      >
        Sort & Filter
        <ChevronDown size={20} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0  z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-3/4 sm:w-2/5 bg-white z-50 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300`}
      >
        <div className="flex justify-end items-center p-4 gap-1">
          <h2 className="text-[13px] text-lg">SORT & FILTER</h2>
          <button onClick={() => setIsOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100%-56px)] space-y-6">
          <div>
            <h3 className="font-medium mb-3 w-full bg-[#F4F4F4] p-2">
              Sort your selected items
            </h3>
            <div className="flex flex-col gap-2 text-sm px-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="sort"
                  value="priceLow"
                  checked={sort === "priceLow"}
                  onChange={(e) => setSort(e.target.value)}
                />
                Low Price
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="sort"
                  value="priceHigh"
                  checked={sort === "priceHigh"}
                  onChange={(e) => setSort(e.target.value)}
                />
                High Price
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="sort"
                  value="newest"
                  checked={sort === "newest"}
                  onChange={(e) => setSort(e.target.value)}
                />
                Newest products
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="sort"
                  value="popular"
                  checked={sort === "popular"}
                  onChange={(e) => setSort(e.target.value)}
                />
                Most Popular
              </label>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3 p-2 bg-[#F4F4F4]">
              Select by your favour
            </h3>
            <div className="px-4">
              <ProductFilter />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

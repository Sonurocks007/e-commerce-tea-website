"use client";

import Link from "next/link";
import Image from "next/image";
import { Prosto_One } from "next/font/google";
import { useState, useEffect } from "react";
import { Menu, X, User, ShoppingBag, Search } from "lucide-react";

const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  // ✅ Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="p-2 md:hidden text-gray-800"
      >
        <Menu />
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-60 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="px-6 space-y-6 overflow-y-auto h-[calc(100%-120px)]">
          <div className="relative">
            <Search
              className="absolute left-3 top-2.5 font-bold text-gray-800"
              size={20}
            />
            <input
              type="text"
              placeholder="Search products"
              className="w-full border rounded-md pl-10 pr-3 py-2 text-sm focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 text-sm">
            <User size={20} />
            <div>
              <p className="font-medium">User Profile</p>
              <p className="text-gray-500 text-xs">
                We know you as a guest user
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <ShoppingBag size={20} />
            <div>
              <p className="font-medium">Your Bag</p>
              <p className="text-gray-500 text-xs">(3) items have been added</p>
            </div>
          </div>

          <hr />

          <nav className="space-y-3 text-sm font-semibold">
            <a href="#" className="block">
              TEA COLLECTIONS
            </a>
            <a href="#" className="block">
              ACCESSORIES
            </a>
            <a href="#" className="block">
              BLOG
            </a>
            <a href="#" className="block">
              CONTACT US
            </a>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gray-50 px-6 py-4 text-xs text-gray-600">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/psychiatrylogo.png"
              alt="Brand Logo"
              width={30}
              height={30}
            />
            <span className={`${prostoOne.className} font-bold text-lg`}>
              Brand Name
            </span>
          </Link>
          <p className="mt-1">
            We offer loose tea leaves of the best quality for your business.
            With 450+ kinds of loose tea, we make a sophisticated selection that
            fits your establishment.
          </p>
          <p className="mt-2 text-[10px] text-gray-400">
            ALL RIGHTS RESERVED © Brand Name Co
          </p>
        </div>
      </div>
    </>
  );
}

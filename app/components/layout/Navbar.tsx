"use client";

import { Prosto_One } from "next/font/google";
import Link from "next/link";
import { Search, User, ShoppingCart } from "lucide-react";
import Image from "next/image";
import NavLinks from "./Navlinks";
import MobileMenu from "./MobileMenu";

const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function Navbar() {
  return (
    <header className="w-full">
      <nav className="flex items-center justify-between px-6  md:px-6 lg:px-12 xl:px-12 py-4 sm:py-2">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/psychiatrylogo.png"
            alt="Brand Logo"
            width={30}
            height={30}
          />
          <span className={`${prostoOne.className} font-bold text-lg md:text-lg lg:text-lg xl:text-xl whitespace-nowrap`}>
            Brand Name
          </span>
        </Link>

        <div className="hidden md:block">
          <NavLinks />
        </div>

        <div className="hidden md:flex items-center gap-5">
          <button aria-label="Search">
            <Search className="w-5 h-5 text-gray-600 hover:text-black" />
          </button>
          <button aria-label="Account">
            <User className="w-5 h-5 text-gray-600 hover:text-black" />
          </button>
          <button aria-label="Cart">
            <ShoppingCart className="w-5 h-5 text-gray-600 hover:text-black" />
          </button>
        </div>

     
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}

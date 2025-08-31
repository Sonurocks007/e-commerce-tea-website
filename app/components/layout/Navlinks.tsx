"use client";

import Link from "next/link";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],      
  weight: ["400", "600"], 
});

const navLinks = [
  { href: "#tea-collections", label: "TEA COLLECTIONS" },
  { href: "#contact-us", label: "ACCESSORIES" },
  { href: "#blog", label: "BLOG" },
  { href: "#contact-us2", label: "CONTACT US" },
];

export default function NavLinks() {
  return (
    <ul className="hidden md:flex gap-4 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] text-[#000000] font-medium">
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={`${montserrat.className}  hover:text-black whitespace-nowrap transition `}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

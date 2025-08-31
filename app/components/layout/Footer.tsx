"use client";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact-us" className="bg-[#f7f7f7] text-[#282828] px-6 md:px-12 lg:px-12 xl:px-12 py-12">
      <div className="max-w-7xl mx-auto flex items-start justify-between gap-10 ">
        <div>
          <h3 className="font-semibold  mb-4">
            COLLECTIONS
          </h3>
          <ul className="space-y-2 text-sm md:text-sm xl:text-[14px] 3xl:text-[21px]">
            {[
              "Black teas",
              "Green teas",
              "White teas",
              "Herbal teas",
              "Matcha",
              "Chai",
              "Oolong",
              "Rooibos",
              "Teaware",
            ].map((item) => (
              <li key={item}>
                <Link href="#" className="hover:underline">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
       
        <div className="flex flex-col gap-6 sm:hidden">
          <div>
            <h3 className="font-semibold   mb-4">LEARN</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="#">About us</Link>
              </li>
              <li>
                <Link href="#">About our teas</Link>
              </li>
              <li>
                <Link href="#">Tea academy</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 whitespace-nowrap">CUSTOMER SERVICE</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="#" className="whitespace-nowrap">Ordering and payment</Link>
              </li>
              <li>
                <Link href="#">Delivery</Link>
              </li>
              <li>
                <Link href="#">Privacy and policy</Link>
              </li>
              <li>
                <Link href="#">Terms & Conditions</Link>
              </li>
            </ul>
          </div>   
        </div>
       

        <div className="hidden md:block">
          <h3 className="font-semibold  text-[10px] md:text-sm xl:text-[18px] 3xl:text-[26px] mb-4">
            LEARN
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#" className="hover:underline">
                About us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline">
                About our teas
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline">
                Tea academy
              </Link>
            </li>
          </ul>
        </div>
        <div className="hidden md:block">
          <h3 className="font-semibold text-[10px] md:text-sm xl:text-[18px] 3xl:text-[26px] mb-4">
            CUSTOMER SERVICE
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#" className="hover:underline">
                Ordering and payment
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline">
                Delivery
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline">
                Privacy and policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
        
        <div className="hidden md:block">
          <h3 className="font-semibold  text-[10px] md:text-sm xl:text-[18px] 3xl:text-[26px] mb-4">
            CONTACT US
          </h3>
          <ul className="space-y-3 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5" />
              <span>
                 3 Falahi, Falahi St, Pasdaran Ave, <br/> Shiraz, Fars Province <br/> Iran
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:amoopur@gmail.com" className="hover:underline">
                amoopur@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href="tel:+989173038406" className="hover:underline">
                +98 9173038406
              </a>
            </li>
          </ul>
        </div>
      </div>
      {/**for mobile */}
       <div className="sm:hidden mt-4 ">
          <h3 className="font-semibold  mb-4">
            CONTACT US
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5" />
              <span>
                3 Falahi, Falahi St, Pasdaran Ave, Shiraz, Fars <br/> Province <br/>  Iran
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:amoopur@gmail.com" className="hover:underline">
                amoopur@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href="tel:+989173038406" className="hover:underline">
                +98 9173038406
              </a>
            </li>
          </ul>
        </div>
    </footer>
  );
}

"use client";
import { useCart } from "@/app/context/CartContext";
import Link from "next/link";

export default function DeliveryPage() {
  const { cart } = useCart();

  const subtotal = cart.reduce((acc, item) => {
    const [rawPrice] = item.price.split("/");
    const priceNum = parseFloat(rawPrice.replace("€", "").trim());
    return acc + priceNum * item.quantity;
  }, 0);

  const delivery = 5;
  const total = subtotal + delivery;
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col items-center px-6 md:px-12 py-10 text-[#282828]">
      <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6 mb-8 font-medium tracking-wide w-full text-center text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
        <span className="">1. MY BAG</span>
        <span className="flex-1 h-[1px] bg-gray-400"></span>
        <span className=" ">2. DELIVERY</span>
        <span className="flex-1 h-[1px] bg-gray-400"></span>
        <span className="">3. REVIEW & PAYMENT</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between w-full">
        <div className="flex flex-col gap-8">
          <div className="w-full md:w-[290px] md:h-[448px] h-full py-6 rounded-sm">
            <h2 className=" text-lg mb-4">Shipping Address</h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-gray-300 col-span-2 bg-[#FFFFFF] px-3 py-2 w-full text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border border-gray-300 bg-[#FFFFFF] col-span-2 px-3 py-2 w-full text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]"
              />
              <input
                type="text"
                placeholder="Street and"
                className="border border-gray-300 bg-[#FFFFFF] px-3 py-2 col-span-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]"
              />
              <input
                type="text"
                placeholder="PostCode"
                className="border border-gray-300 bg-[#FFFFFF] px-3 py-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]"
              />
              <input
                type="text"
                placeholder="City"
                className="border border-gray-300 bg-[#FFFFFF] px-3 py-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]"
              />
              <select className="border border-gray-300 bg-[#FFFFFF] px-3 py-2 col-span-2 text-gray-400 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
                <option>Country</option>
                <option>Germany</option>
                <option>France</option>
                <option>Italy</option>
              </select>
            </div>
          </div>
        </div>
        <div className="w-full md:w-[312px] h-full  md:h-[282px]">
          <div>
            <div className="p-6 rounded-sm">
              <h2 className=" text-lg mb-2 whitespace-nowrap">
                Billing Address
              </h2>
              <p className="mb-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] text-[#A0A0A0] whitespace-nowrap">
                (Same as shipping address)
              </p>
              <label className="flex items-center gap-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] text-gray-600">
                <input type="checkbox" className="w-4 h-4" />
                <span className="ml-2">Bill to different address</span>
              </label>
            </div>

            <div className="p-6 rounded-sm">
              <h2 className=" text-lg mb-2">Contact information</h2>
              <input
                type="email"
                placeholder="Email Address"
                className="border border-gray-300 bg-[#FFFFFF] px-3 py-2 w-full text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]"
              />
            </div>
          </div>
        </div>
        <div className="w-full md:w-[455px] md:h-[410px] bg-[#F4F4F4] py-6 space-y-4 rounded-md">
          <h2 className="text-lg">Order summary</h2>
          <div className="flex justify-between text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
            <span>Subtotal</span>
            <span>€{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
            <span>Delivery</span>
            <span>€{delivery.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg">
            <span>Total</span>
            <span>€{total.toFixed(2)}</span>
          </div>
          <p className="text-gray-500 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
            Estimated shipping time: 2 days
          </p>
          <Link
            href="/cart/payment"
            className="bg-black text-white w-full mt-8 py-3 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] flex justify-center items-center"
          >
            GO TO PAYMENT
          </Link>
        </div>
      </div>
    </div>
  );
}

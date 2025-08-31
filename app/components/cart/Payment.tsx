"use client";
import { useCart } from "@/app/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function Payment() {
  const { cart } = useCart();

  const subtotal = cart.reduce((acc, item) => {
    const [rawPrice] = item.price.split("/");
    const priceNum = parseFloat(rawPrice.replace("€", "").trim());
    return acc + priceNum * item.quantity;
  }, 0);

  const delivery = 3.95;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen  flex flex-col items-center px-6 md:px-12 py-10 text-[#282828]">
      <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6 mb-8 font-medium tracking-wide w-full text-center text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
        <span>1. MY BAG</span>
        <span className="flex-1 h-[1px] bg-gray-400"></span>
        <span>2. DELIVERY</span>
        <span className="flex-1 h-[1px] bg-gray-400"></span>
        <span>3. REVIEW & PAYMENT</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between w-full gap-6">
        <div className="flex flex-col gap-8 w-full md:w-[290px]">
          <div className="py-6 rounded-sm">
            <h2 className="text-lg mb-4">Delivery Details</h2>
            <p className="text-sm text-gray-700">
              3 Falahi St , Falahi Ave, <br /> Pasdaran Blvd, Fars Province ,{" "}
              <br /> Shiraz <br />
              71856-95159 <br /> Iran
            </p>
            <h3 className="mt-4 font-semibold text-sm">Billing Address</h3>
            <p className="text-sm text-gray-600">Same as shipping address</p>
            <h3 className="mt-4 font-semibold text-sm">Contact information</h3>
            <p className="text-sm text-gray-600">amoopur@gmail.com@gmail.com</p>
            <button className="text-yellow-500 mt-3 text-sm">
              EDIT DETAILS
            </button>
          </div>
        </div>

        <div className="w-full md:w-[312px] ">
          <div className="p-6 rounded-sm space-y-4  ">
            <h2 className="text-lg mb-2">Payment type</h2>

            <div className="border flex items-center justify-center py-2 border-gray-300">
              <span className="font-semibold">VISA</span>
            </div>

            <div className="border p-4 space-y-4 border-black">
              <div className="flex items-center gap-2 text-sm font-medium">
                <span className="whitespace-nowrap">Credit or Debit card</span>
                <Image
                  src="/images/visa.png"
                  alt="visa"
                  width={30}
                  height={30}
                />
                <Image
                  src="/images/master.png"
                  alt="mastercard"
                  width={30}
                  height={30}
                />
                <Image
                  src="/images/ideal.png"
                  alt="ideal"
                  width={30}
                  height={30}
                />
              </div>

              <div className="space-y-5">
                <div className="flex flex-col">
                  <label className="text-sm text-gray-600 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="XXXX   XXXX   XXXX   XXXX"
                    className="w-full border-b border-gray-300 focus:border-black focus:outline-none px-1 py-1 text-sm tracking-widest placeholder-gray-400"
                  />
                </div>

                <div className="flex gap-5">
                  <div className="flex flex-col w-1/2">
                    <label className="text-sm text-gray-600 mb-1">
                      Expired date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full border-b border-gray-300 focus:border-black focus:outline-none px-1 py-1 text-sm placeholder-gray-400"
                    />
                  </div>
                  <div className="flex flex-col w-1/2">
                    <label className="text-sm text-gray-600 mb-1">CVC</label>
                    <input
                      type="text"
                      placeholder="XXX"
                      className="w-full border-b border-gray-300 focus:border-black focus:outline-none px-1 py-1 text-sm placeholder-gray-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full border border-gray-400 py-2 text-sm font-medium">
              ADVANCED PAYMENT
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className=" w-full md:w-[455px]  bg-[#F4F4F4] py-6 px-6 space-y-4">
            <h2 className="text-lg">Order summary</h2>
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivery</span>
              <span>€{delivery.toFixed(2)}</span>
            </div>
            <hr />
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>
            <p className="text-gray-500 text-sm">
              Estimated shipping time: 2 days
            </p>
          </div>
          <div>
            <Link href="/cart/paymentstatus" passHref>
              <button className="bg-black text-white w-full py-3 text-sm">
                PAY
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

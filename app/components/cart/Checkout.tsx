"use client";
import Image from "next/image";
import { ChevronRight, Minus, Plus } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

export default function Checkout() {
  const { cart, updateQuantity, removeFromCart } = useCart();

  const subtotal = cart.reduce((acc, item) => {
    const [rawPrice] = item.price.split("/");
    const priceNum = parseFloat(rawPrice.replace("€", "").trim());
    return acc + priceNum * item.quantity;
  }, 0);

  const delivery = 5;
  const total = subtotal + delivery;

  return (
    <div className="bg-white text-[#282828] px-6 md:px-12 lg:px-16 py-8">
      <div className="flex items-center justify-between w-full text-sm font-medium">
        <div className="flex items-center">1. MY BAG</div>
        <div className="h-[1px] bg-gray-300 flex-1 mx-4"></div>
        <div className="flex items-center">
          <p className={`${montserrat.className} text-[#A0A0A0]`}>2. DELIVERY</p>
        </div>
        <div className="h-[1px] bg-gray-300 flex-1 mx-4"></div>
        <div className="flex items-center">
          <p className={`${montserrat.className} text-[#A0A0A0]`}>
            3. REVIEW & PAYMENT
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-[220px] py-8">
         <div className="w-1/2  lg:w-1/2 space-y-6">
          {cart.map((item) => {
            const [rawPrice, rawPortion] = item.price.split("/");
            const priceNum = parseFloat(rawPrice.replace("€", "").trim());
            const portion = rawPortion?.trim() || "";

            return (
              <div
                key={item.id}
                className="flex gap-2  pb-4"
              >
                <div className="flex items-center gap-4">
                  <div className="h-[71px] w-[71px] relative">
                    <Image
                      src={item.image}
                      alt="image"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className=" ">
                  <div className="flex justify-between gap-20">
                    <div className="">
                      <p className=" ">
                        {item.name} {portion && `- ${portion}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mb-4 ">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.max(1, item.quantity - 1)
                          )
                        }
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm font-medium "
                      >
                        REMOVE
                      </button>
                    </div>
                    <div>
                      <span className="ml-4">
                        €{(priceNum * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div>
            <div className="border h-[1px] border-[#A0A0A0] bg-[#F4F4F4] font-medium"></div>
            <div className="flex justify-between py-4 ">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-center">
              <button className="border px-6 py-4 text-sm font-medium">
                BACK TO SHOPPING
              </button>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-10">
          <div className= "w-full bg-[#F4F4F4] p-6 space-y-4 rounded-md">
            <h2 className="text-lg">Order summary</h2>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>€{delivery.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>
            <p className="text-sm text-gray-500">
              Estimated shipping time: 2 days
            </p>
            <button className="bg-black text-white w-full py-3">
              CHECK OUT
            </button>
          </div>

          <div className="w-full  p-8 bg-[#F4F4F4]">
            <h2 className="text-lg  mb-4">Payment type</h2>
            <div className="flex justify-between ">
              <Image
                src="/images/visa.png"
                alt="visa"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <Image
                src="/images/master.png"
                alt="Mastercard"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <Image
                src="/images/master2.png"
                alt="Maestro"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <Image
                src="/images/ideal.png"
                alt="iDeal"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <Image
                src="/images/advance.png"
                alt="Advance Payment"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </div>
          </div>

          <div className="w-full bg-[#F4F4F4]  p-4">
            <h2 className="text-lg mb-4">Delivery and retour</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4" />
                <span>Order before 12:00 and we will ship the same day.</span>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4" />
                <span>
                  Orders made after Friday 12:00 are processed on Monday.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4" />
                <span>To return your articles, please contact us first.</span>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4" />
                <span>Postal charges for retour are not reimbursed.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

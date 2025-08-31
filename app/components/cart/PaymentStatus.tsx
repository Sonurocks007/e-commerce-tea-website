"use client";
import { useCart } from "@/app/context/CartContext";
import Image from "next/image";
import { Prosto_One } from "next/font/google";

const prostoOne = Prosto_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});


export default function OrderConfirmation() {
  const { cart } = useCart();

  const subtotal = cart.reduce((acc, item) => {
    const [rawPrice] = item.price.split("/");
    const priceNum = parseFloat(rawPrice.replace("€", "").trim());
    return acc + priceNum * item.quantity;
  }, 0);

  const delivery = 3.95;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen px-6 md:px-12 py-10 text-[#282828] bg-white">
      <div className="flex flex-col items-center justify-center">
        <h1 className={`${prostoOne.className} text-xl md:text-2xl font-semibold mb-2`}>THANK YOU!</h1>
        <p className="text-gray-600 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] text-center">
          We received your order and will start preparing your package right
          away. <br />
          You will receive a confirmation email in a moment.
        </p>

        <p className="mt-6 font-medium text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
          ORDER DETAILS - <span className="">8972491047359</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between w-full gap-6 mt-10">
        <div className="flex flex-col justify-between w-full md:w-[453px]">
          <div className="flex flex-col gap-4 w-full">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between pb-3 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={item.image}
                    alt="image"
                    width={50}
                    height={50}
                    className="object-cover rounded max-w-full"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <span>
                  €
                  {(
                    parseFloat(item.price.replace("€", "").trim()) *
                    item.quantity
                  ).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full md:w-[264px]">
          <h2 className="text-[12px] md:text-sm xl:text-[16px] 3xl:text-[21px]">Delivery Details</h2>
          <h3 className="text-[12px] md:text-sm xl:text-[16px] 3xl:text-[21px] font-medium">Shipping address</h3>
          <div className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] ">
            <p>
              3 Falahi St, Falahi Ave, <br />
              Pasdaran Blvd, Fars Province, <br />
              Shiraz <br />
              71856-95159 <br /> Iran
            </p>
          </div>
          <div>
            <h3 className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] font-medium">
              Billing address
            </h3>
            <p className="text-gray-600 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
              Same as shipping address
            </p>
          </div>
          <div>
            <h3 className="font-medium text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
              Contact information
            </h3>
            <p className="text-gray-600 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px]">
              amoopur@gmail.com
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-[264px]">
          <div>
            <h2 className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] font-medium">Payment method</h2>
            <p className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] font-medium ">
              Master card
            </p>
            <p className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] ">
              XXXX XXXX XXXX 5425
            </p>
          </div>

          <div>
            <h3 className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] font-medium  mt-4">Estimated shipping</h3>
            <p className="text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] ">
              16 June 2024
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-10">
        <div className="space-y-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] w-full md:w-[453px]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>€{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>€{delivery.toFixed(2)}</span>
          </div>
          <hr />
          <div className="flex justify-between">
            <span className="text-[14px]">Total</span>
            <span className="text-medium font-medium">
              €{total.toFixed(2)}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-4 w-full md:w-auto">
          <button className="bg-black text-white px-6 py-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] w-full md:w-auto">
            KEEP SHOPPING
          </button>
          <button className="px-6 py-2 text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] w-full md:w-auto border border-gray-400">
            PRINT RECEIPT
          </button>
        </div>
      </div>
    </div>
  );
}

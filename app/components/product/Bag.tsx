"use client";

import { useEffect } from "react";
import { useCart } from "@/app/context/CartContext";
import { X, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { products } from "@/app/utils/product";

interface BagProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Bag({ isOpen, onClose }: BagProps) {
  const { cart, removeFromCart, updateQuantity } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  

  const subtotal = cart.reduce(
    (acc, item) =>
      acc + parseFloat(item.price.split("/")[0].replace("€", "")) * item.quantity,
    0
  );
  const delivery = cart.length > 0 ? 3.95 : 0;
  const total = subtotal + delivery;
  const product = products[0];
const rawPrice = product.price; 

const portion = rawPrice.split("/")[1].trim(); 


  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed top-0 right-0 h-full w-90 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } flex flex-col justify-between`}
      >

        <div className="flex items-center justify-between p-4 ">
          <h2 className="text-lg ">My Bag</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>


        <div className="p-4 flex-1 overflow-y-auto space-y-4 text-[#282828]">
          {cart.length === 0 ? (
            <p className="text-sm text-gray-500">Your bag is empty.</p>
          ) : (
            cart.map((item) => {
              const priceNum = parseFloat(item.price.split("/")[0].replace("€", ""));
              return (
                <div key={item.id} className="flex items-center justify-between">
                  <div className=" flex gap-3 ">
                   <div  className="h-[71px] w-[71px] relative">
                     <Image
                      src={item.image}
                      alt={item.name[0]} 
                      fill  
                      className="object-cover"                 
                    />
                   </div>
                   <div>
                    <div className="flex flex-col text-[14px]  ">
                      <div className="flex justify-between ">
                        <div>
                        <span className="">{item.name.join(" ")}</span> - <span>{portion}</span>
                      </div>

                      <div className="flex items-center mb-4 gap-2  px-2  font-semibold">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, Math.max(1, item.quantity - 1))
                          }
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      </div>

                    </div>
                    <div className="flex justify-between mt-2 ">
                    
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs  mt-1"
                      >
                        REMOVE
                      </button>
                      <span className="text-sm font-medium">
                    €{(priceNum * item.quantity).toFixed(2)}
                  </span>
                  </div>
                   </div>
                    
                  </div>
                  

                 
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4  flex flex-col gap-2 text-sm">
            <div className="border-[1px] border-[#A0A0A0] "></div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>€{delivery.toFixed(2)}</span>
            </div>
            <div className="border border-[#A0A0A0] pl-7"></div>
            <div className="flex justify-between  font-semibold text-[14px]">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-black text-white py-2  mt-2">
              PURCHASE
            </button>
          </div>
        )}
      </div>
    </>
  );
}

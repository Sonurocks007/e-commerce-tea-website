"use client";

import { ChevronRight, Lock, Mail } from "lucide-react";

export default function AuthPage() {
  return (
    <div className="min-h-screen flex justify-center p-4 sm:px-6 md:px-12 py-10">
      <div className="w-full">
        <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-10 lg:gap-12 xl:gap-14 ">

          <div className="p-6 w-full md:w-[552px] h-full space-y-4 bg-[#F4F4F4]">
            <h2 className="text-lg font-semibold">Already a customer?</h2>
            <p className="text-gray-500 text-sm">
              Welcome back! Sign in for faster checkout.
            </p>
            <div className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 pl-10 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"/>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 pl-10 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-1">
                <input type="checkbox" />
                Please remember me
              </label>
              <a href="#" className="text-[#C3B212]">
                Forget password?
              </a>
            </div>
            <button className="w-full bg-black text-white py-2 mt-2">
              SIGN IN
            </button>
          </div>

          <div className="flex flex-col gap-6 w-full md:w-[456px]">
            
            <div className="p-6 space-y-4 text-sm bg-[#F4F4F4]">
              <h2 className="text-lg font-semibold">New to our company?</h2>
              <p className="text-gray-500 text-sm">
                Create an account for the best experience
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-center gap-2">
                  <ChevronRight size={14} /> Modify and track your orders
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight size={14} /> Faster checkout
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight size={14} /> Get a 10% discount for new customer
                </li>
              </ul>
              <button className="w-full border border-gray-400 py-2 mt-2">
                CREATE AN ACCOUNT
              </button>
            </div>

            <div className="bg-[#F4F4F4] p-6 space-y-4">
              <h2 className="text-lg font-semibold">Guest checkout</h2>
              <p className="text-gray-500 text-sm">
                Not ready to become a customer?
              </p>
              <button className="w-full border border-gray-400 py-2 mt-2">
                CHECKOUT AS A GUEST
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

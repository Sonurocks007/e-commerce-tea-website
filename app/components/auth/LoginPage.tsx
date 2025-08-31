"use client";

import Image from "next/image";
import { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google"; 
import toast from "react-hot-toast";

interface LoginPageProps {
  onEmailLogin?: (data: { email: string; password: string }) => void;
  onGoogleLogin?: (token: string) => void;
  loading?: boolean;
  error?: string | null;
}

export default function LoginPage({ onEmailLogin, onGoogleLogin, loading, error }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onEmailLogin) onEmailLogin({ email, password });
  };

  const googleLogin = useGoogleLogin({
    onSuccess: tokenResponse => {
      if (onGoogleLogin) onGoogleLogin(tokenResponse.access_token);
      toast.success("Google login successful");
    },
    onError: () => {
      toast.error("Google login failed");
    },
  });

  return (
    <div className="w-full bg-white flex gap-4 h-fit min-h-screen relative">
      <div className="md:w-1/2 flex flex-col gap-14 w-full h-fit min-h-screen justify-center items-center px-6">
        <div className="w-full px-14">
          <h1 className="text-xl md:text-2xl text-center text-gray-600 font-bold">
            Hanging Panda
          </h1>
        </div>

        <div className="flex gap-5 w-fit flex-col">
          <div className="flex justify-center items-end gap-2 md:gap-8 flex-wrap">
            <div>
              <h1 className="md:text-xl text-lg mb-4 font-semibold">
                Sign In To Pandas
              </h1>

              <div
                onClick={() => googleLogin()}
                className="flex gap-2 w-full sm:w-64 h-12 justify-center px-3 rounded-lg items-center border-2 border-violet-500 cursor-pointer"
              >
                <div className="w-8 h-8">
                  <Image src="/images/googleicon.webp" alt="google" width={72} height={72} />
                </div>
                <h1 className="text-sm sm:text-base">Sign in with Google</h1>
              </div>
            </div>

            <div className="flex gap-2 w-full sm:w-64 h-12 justify-center px-3 rounded-lg items-center border-2 border-violet-500 cursor-pointer">
              <div className="w-8 h-8">
                <Image src="/images/account-email.webp" alt="email" width={72} height={72} />
              </div>
              <h1 className="text-sm sm:text-base">Sign in with Email</h1>
            </div>
          </div>

          <div className="flex py-4 mt-5 gap-4 justify-center items-center">
            <div className="text-2xl font-bold bg-gray-500 w-11 h-1 rounded-full"></div>
            <h1 className="text-2xl font-bold text-gray-500">OR</h1>
            <div className="text-2xl font-bold bg-gray-500 w-11 h-1 rounded-full"></div>
          </div>

          {error && <p className="text-red-500">{error}</p>}

          <form className="flex flex-col justify-center items-center gap-8 w-full" onSubmit={handleSubmit}>
            <div className="flex flex-wrap gap-2 w-full justify-center items-center">
              <input
                className="w-full outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                className="w-full outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="px-1 flex flex-col gap-3 w-full">
              <button
                className="bg-gray-800 text-white w-full py-3 rounded-lg cursor-pointer disabled:opacity-50"
                type="submit"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
              <div className="flex flex-col text-sm gap-2 justify-center items-center">
                <a
                  className="border-2 border-violet-500 flex justify-center items-center text-violet-500 w-full py-3 rounded-lg"
                  href="/auth/signup"
                >
                  Register now
                </a>
                <div className="flex justify-end w-full px-3">
                  <a className="text-blue-700" href="/auth/forgot">
                    Forget Password?
                  </a>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="min-h-screen relative md:flex hidden w-1/2">
        <Image src="/images/loginpageimage.webp" alt="loginpage" fill className="h-screen object-cover" />
      </div>
    </div>
  );
}

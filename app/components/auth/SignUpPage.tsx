"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "react-toastify";
import { GoogleLogin, CredentialResponse } from "@react-oauth/google";

interface SignUpPageProps {
  onEmailSignup: (userData: {
    firstName: string;
    lastName?: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
  }) => void;
  onGoogleSignup: (token: string) => void;
  loading: boolean;
  error: string | null;
}

export default function SignUpPage({
  onEmailSignup,
  onGoogleSignup,
  loading,
  error,
}: SignUpPageProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Handle Email Signup
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    onEmailSignup({
      firstName,
      lastName,
      email,
      phone,
      password,
      confirmPassword,
    });
  };

  // Handle Google Signup
  const handleGoogleSuccess = (credentialResponse: CredentialResponse) => {
    if (credentialResponse.credential) {
      onGoogleSignup(credentialResponse.credential);
      toast.success("Google signup successful!");
    } else {
      toast.error("Google signup failed!");
    }
  };

  const handleGoogleError = () => {
    toast.error("Google signup failed!");
  };

  // Show error from Redux if exists
  if (error) {
    toast.error(error);
  }

  return (
    <div className="w-full bg-white flex gap-4 h-fit min-h-screen relative">
      {/* Left Image */}
      <div className="min-h-screen relative md:flex hidden w-1/2">
        <Image
          src="/images/registerpageimage.webp"
          alt="registerpage"
          fill
          className="h-screen object-cover"
        />
      </div>

      {/* Right Form */}
      <div className="md:w-1/2 flex flex-col gap-14 w-full h-fit min-h-screen justify-center items-center px-6">
        <div className="w-full px-14">
          <h1 className="text-xl md:text-2xl text-center text-gray-600 font-bold">
            Hanging Panda
          </h1>
        </div>

        <div className="flex gap-5 w-fit flex-col">
          {/* Google & Email Signup Buttons */}
          <div className="flex justify-center items-end gap-2 md:gap-8 flex-wrap">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap
            />

            <div className="flex gap-2 w-full sm:w-64 h-12 justify-center px-3 rounded-lg items-center border-2 border-violet-500">
              <div className="w-8 h-8">
                <Image
                  src="/images/account-email.webp"
                  alt="email"
                  width={72}
                  height={72}
                />
              </div>
              <h1 className="text-sm sm:text-base">Sign up with Email</h1>
            </div>
          </div>

          {/* Divider */}
          <div className="flex py-4 mt-5 gap-4 justify-center items-center">
            <div className="text-2xl font-bold bg-gray-500 w-11 h-1 rounded-full"></div>
            <h1 className="text-2xl font-bold text-gray-500">OR</h1>
            <div className="text-2xl font-bold bg-gray-500 w-11 h-1 rounded-full"></div>
          </div>

          {/* Email Signup Form */}
          <form
            className="flex flex-col justify-center items-center gap-8 w-full"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-wrap gap-2 w-full justify-center items-center">
              {/* Name Fields */}
              <div className="flex flex-wrap gap-3">
                <input
                  className="w-72 outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
                <input
                  className="w-72 outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              {/* Email & Phone */}
              <div className="flex flex-wrap gap-3">
                <input
                  className="w-72 outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  className="w-72 outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {/* Password Fields */}
              <div className="flex flex-wrap gap-3">
                <input
                  className="w-72 outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <input
                  className="w-72 outline-none border-b-[1px] text-sm px-1 py-3 border-gray-500"
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="px-1 flex flex-col gap-3 w-full">
              <div className="flex items-center justify-center">
                <button
                  className="bg-gray-800 text-white w-1/2 py-3 rounded-lg cursor-pointer"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </button>
              </div>

              {/* Login Link */}
              <div className="flex font-semibold text-sm gap-2 justify-center items-center">
                <h1>Already have an account?</h1>
                <a className="text-blue-700" href="/auth/login">
                  Login
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

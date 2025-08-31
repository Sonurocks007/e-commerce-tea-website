"use client";
import { LoginPage } from "@/app/components";
import { loginUser, loginWithGoogle } from "@/app/redux/slices/authSlice";
import type { AppDispatch } from "@/app/redux/store";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/app/redux/store";
import toast from "react-hot-toast";

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const handleEmailLogin = async (data: { email: string; password: string }) => {
    const result = await dispatch(loginUser(data));
    if (loginUser.fulfilled.match(result)) {
      toast.success("Login successful");
      router.push("/home");
    } else {
      toast.error(result.payload as string);
    }
  };

  const handleGoogleLogin = async (token: string) => {
    const result = await dispatch(loginWithGoogle({ token }));
    if (loginWithGoogle.fulfilled.match(result)) {
      toast.success("Google login successful");
      router.push("/home");
    } else {
      toast.error(result.payload as string);
    }
  };

  return (
    <LoginPage
      onEmailLogin={handleEmailLogin}
      onGoogleLogin={handleGoogleLogin}
      loading={loading}
      error={error}
    />
  );
}

"use client";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { SignUpPage } from "@/app/components";
import { signupUser, signupWithGoogle } from "@/app/redux/slices/authSlice";
import type { AppDispatch, RootState } from "@/app/redux/store";
import { toast } from "react-toastify";

export default function SignUp() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const handleEmailSignup = async (userData: {
    firstName: string;
    lastName?: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
  }) => {
    const result = await dispatch(signupUser(userData));
    if (signupUser.fulfilled.match(result)) {
      toast.success("Signup successful ");
      router.push("/home");
    } else {
      toast.error(result.payload as string);
    }
  };

  const handleGoogleSignup = async (token: string) => {
    const result = await dispatch(signupWithGoogle({ token }));
    if (signupWithGoogle.fulfilled.match(result)) {
      toast.success("Google signup successful ");
      router.push("/home");
    } else {
      toast.error(result.payload as string);
    }
  };

  return (
    <SignUpPage
      onEmailSignup={handleEmailSignup}
      onGoogleSignup={handleGoogleSignup}
      loading={loading}
      error={error}
    />
  );
}

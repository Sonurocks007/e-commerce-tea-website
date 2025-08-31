"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "./redux/store";

export default function DefaultPage() {
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace("/home");        
    } else {
      router.replace("/auth/login"); 
    }
  }, [user, router]);

  return null;
}

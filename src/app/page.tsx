"use client";
import { useEffect } from "react";
import { AuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

export default function Home() {
  const { user, checkAuth } = AuthStore();
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      if (user.role === "SUPER_ADMIN") {
        router.push("/superadmin/dashboard");
      } else if (user.role === "SCHOOL_ADMIN") {
        router.push("/school/dashboard");
      }
    } else {
      router.push("/auth/login");
    }
  }, [user]);

  return null;
}

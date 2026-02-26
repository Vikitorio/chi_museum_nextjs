"use client";

import { RootState } from "@/redux-store/store";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
const router = useRouter();
  const { authorizated } = useSelector((state: RootState) => state.authorization);
  const hasToken = typeof window !== "undefined" && !!localStorage.getItem("token");
  const isAuthorized = authorizated || hasToken;

  useEffect(() => {
    if (!isAuthorized) {
      router.replace("/login"); 
    }
  }, [isAuthorized, router]);

  if (!isAuthorized) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
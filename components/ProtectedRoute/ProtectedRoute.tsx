"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/redux-store/store";
import { useRouter } from "next/navigation";
const ProtectedRoute = async ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const auth = useSelector(
    (state: RootState) => state.authorization.authorizated,
  );
  if (!auth) {
    router.push("/login");
  }
  return <>{children}</>;
};

export default ProtectedRoute;

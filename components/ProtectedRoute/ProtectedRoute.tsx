import { redirect } from "next/navigation"
import { cookies } from "next/headers"
const ProtectedRoute = async ({ children }: { children: React.ReactNode }) => {
  const cooki = await cookies();
  const token = cooki.get("token")?.value;

  if (!token) {
    redirect("/login")
  }
  return <>{children}</>;

};

export default ProtectedRoute;

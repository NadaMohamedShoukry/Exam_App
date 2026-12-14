import AuthVisuals from "@/features/authentication/layout/auth-visuals";
import { ReactNode } from "react";

interface AuthLayoutTypes {
  children: ReactNode;
}
function AuthLayout({ children }: AuthLayoutTypes) {
  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
      {/* Fixed welcome section */}
      <AuthVisuals />
      {/* Dynamic auth forms */}
      <section className="flex flex-col items-center justify-center my-29 mx-29">
        {children}
      </section>
    </main>
  );
}

export default AuthLayout;

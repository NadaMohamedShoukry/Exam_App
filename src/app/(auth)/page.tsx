import LoginForm from "@/features/authentication/components/login/login-form";
import { getSessionUser } from "@/features/authorization/lib/authorizaion";
import { getDashboardRoute } from "@/features/authorization/lib/get-dashboard-route";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
async function LoginPage() {
  // When a user tries to access login while already authenticated
  // const user = await getSessionUser();
  // if (user) {
  //   redirect(getDashboardRoute(user.role));
  // }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl text-gray-800 font-bold">Login</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <LoginForm />
      </Suspense>
      <p className="font-medium text-sm text-center text-gray-500 mt-3">
        Don’t have an account?
        <Link
          href="/create-account"
          className="text-blue-600 hover:underline ml-1"
        >
          Create yours
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;

import LoginForm from "@/features/authentication/components/login/login-form";
import Link from "next/link";
function LoginPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl text-gray-800 font-bold">Login</h1>
      <LoginForm />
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

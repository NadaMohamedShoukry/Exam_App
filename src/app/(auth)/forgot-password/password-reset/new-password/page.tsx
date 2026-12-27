import NewPasswordForm from "@/features/authentication/components/password-management/new-password-form";
import Link from "next/link";
import { Suspense } from "react";

function NewPasswordPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="pb-6 space-y-2.5">
        <h1 className="text-3xl text-gray-800 font-bold">
          Create a New Password
        </h1>
        <p className="font-normal text-[16px] text-gray-500 ">
          Create a new strong password for your account.
        </p>
      </div>
      <Suspense fallback={<p>Loading...</p>}>
        <NewPasswordForm />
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

export default NewPasswordPage;

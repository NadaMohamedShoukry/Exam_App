import VerifyEmailForm from "@/features/authentication/components/create-account/verify-email-form";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
type VerifyEmailPageProps = {
  searchParams: Promise<{ email?: string }>;
};
async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  const { email } = await searchParams;
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Image
        src="/progress_1.jpg"
        alt={"progress-1"}
        width={452}
        height={34.14}
      />
      <div className="mr-auto">
        <h1 className=" text-3xl text-gray-800 font-bold mb-3">
          Create Account
        </h1>
        <div className="space-y-2.5">
          <h2 className="text-2xl font-bold text-blue-600">Verify OTP</h2>
          <div className="text-[16px] font-medium text-gray-500">
            <p>Please enter the 6-digit code we have sent to:</p>

            <p className="text-gray-800">
              {email}
              <Link
                href="/create-account"
                className="ml-1 text-blue-600 hover:underline"
              >
                Edit
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Suspense fallback={<p>Loading...</p>}>
        <VerifyEmailForm email={email ?? ""} />
      </Suspense>
    </div>
  );
}

export default VerifyEmailPage;

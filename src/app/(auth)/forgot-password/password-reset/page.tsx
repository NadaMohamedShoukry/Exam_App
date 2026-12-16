import BackButton from "@/shared/components/back-button";
import Link from "next/link";
type PasswordResetPageProps = {
  searchParams: Promise<{ email?: string }>;
};
async function PasswordResetPage({ searchParams }: PasswordResetPageProps) {
  const { email } = await searchParams;
  return (
    <div className="flex flex-col gap-10">
      <BackButton />
      <div className="pb-6 space-y-4">
        <h1 className="text-3xl text-gray-800 font-bold">
          Password Reset Sent
        </h1>
        <div className="font-normal space-y-4">
          <p className="text-[16px] text-gray-800 ">
            We have sent a password reset link to:
            <span className="text-blue-600">{email}.</span>
          </p>
          <p className="text-[16px] text-gray-800">
            Please check your inbox and follow the instructions to reset your
            password.
          </p>
          <p className="text-sm text-gray-500">
            If you don’t see the email within a few minutes, check your spam or
            junk folder.
          </p>
        </div>
      </div>

      <p className="font-medium text-sm  text-gray-500 mt-3">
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

export default PasswordResetPage;

import CreateAccountForm from "@/features/authentication/components/create-account/create-account-form";
import Link from "next/link";
function CreateAccountPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl text-gray-800 font-bold">Create Account</h1>
      <CreateAccountForm />
      <p className="font-medium text-sm text-center text-gray-500 mt-3">
        Already have an account ?
        <Link href="/" className="text-blue-600 hover:underline ml-1">
          Login
        </Link>
      </p>
    </div>
  );
}

export default CreateAccountPage;

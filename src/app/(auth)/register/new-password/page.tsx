import NewPasswordForm from "@/features/authentication/components/register/new-password-form";
import Image from "next/image";

function NewPasswordPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Image
        src="/progress_3.jpg"
        alt={"progress-2"}
        width={452}
        height={34.14}
      />
      <div className="mr-auto">
        <h1 className=" text-3xl text-gray-800 font-bold mb-3">
          Create Account
        </h1>
        <NewPasswordForm />
      </div>
    </div>
  );
}

export default NewPasswordPage;

import PersonalInfoForm from "@/features/authentication/components/register/personal-info-form";
import Image from "next/image";

function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Image
        src="/progress_2.jpg"
        alt={"progress-2"}
        width={452}
        height={34.14}
      />
      <div className="mr-auto">
        <h1 className=" text-3xl text-gray-800 font-bold mb-3">
          Create Account
        </h1>
        <PersonalInfoForm />
      </div>
    </div>
  );
}

export default RegisterPage;

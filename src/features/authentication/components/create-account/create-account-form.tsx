"use client";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateAccountFormValues,
  createAccountSchema,
} from "../../lib/schemas/auth.schema";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import useCreateAccount from "../../lib/api/mutations/useCreateAccount";
import Error from "@/shared/components/error";
import { Button } from "@/components/ui/button";
function CreateAccountForm() {
  const router = useRouter();
  const createAccountMutation = useCreateAccount();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateAccountFormValues>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: CreateAccountFormValues) => {
    console.log("i am in");
    createAccountMutation.mutate(data, {
      onSuccess: () => {
        console.log("successssss is here ");
        router.push(`/verify-otp?email=${encodeURIComponent(data.email)}`);
      },
      onError: (error) => {
        console.error(error.message);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Field className="gap-px">
        <FieldLabel
          htmlFor="email-to-create-account"
          className="font-medium text-[16px] text-gray-800"
        >
          Email <span className="text-red-600">*</span>
        </FieldLabel>
        <Input
          id="email-to-create-account"
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0"
          type="email"
          placeholder="Enter your email"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        <FieldError errors={[errors.email]} />
      </Field>

      {/* Error Handling */}
      {createAccountMutation.isError && (
        <Error message={createAccountMutation.error.message} />
      )}

      <Button
        className="mt-6 h-11.5 w-113 border border-blue-600 rounded-none bg-blue-50 hover:bg-blue-100 text-gray-800 text-sm font-medium"
        type="submit"
        disabled={createAccountMutation.isPending}
      >
        {createAccountMutation.isPending ? "Sending..." : "Next  >"}
      </Button>
    </form>
  );
}
export default CreateAccountForm;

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
import ErrorMessage from "@/shared/components/error-message";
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
    createAccountMutation.mutate(data, {
      onSuccess: () => {
        router.push(
          `/create-account/verify-email?email=${encodeURIComponent(data.email)}`,
        );
      },
      onError: (error: unknown) => {
        if (error instanceof Error) {
          console.error(error.message);
        } else {
          console.error("An unexpected error occurred:", error);
        }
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
        <ErrorMessage message={createAccountMutation.error.message} />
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

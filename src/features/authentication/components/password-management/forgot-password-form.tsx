"use client";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { Button } from "@/components/ui/button";
import {
  ForgotPasswordFormValues,
  forgotPasswordSchema,
} from "../../lib/schemas/auth.schema";
import useForgotPassword from "../../lib/api/mutations/useForgotPassword";
import { IForgotPasswordRequest } from "../../lib/types/auth";
import ErrorMessage from "@/shared/components/error-message";
function ForgotPasswordForm() {
  const router = useRouter();

  const forgotPasswordMutation = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    console.log("i am in");
    const requestData: IForgotPasswordRequest = {
      email: data.email,
      redirectUrl: `${window.location.origin}/forgot-password/password-reset/new-password`,
    };

    forgotPasswordMutation.mutate(requestData, {
      onSuccess: () => {
        console.log("successssss is here ");
        router.push(
          `/forgot-password/password-reset?email=${encodeURIComponent(data.email)}`,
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
      {forgotPasswordMutation.isError && (
        <ErrorMessage message={forgotPasswordMutation.error.message} />
      )}

      <Button
        className="mt-6 h-11.5 w-113 border border-blue-600 rounded-none bg-blue-50 hover:bg-blue-100 text-gray-800 text-sm font-medium"
        type="submit"
        disabled={forgotPasswordMutation.isPending}
      >
        {forgotPasswordMutation.isPending ? "Sending..." : "Next  >"}
      </Button>
    </form>
  );
}

export default ForgotPasswordForm;

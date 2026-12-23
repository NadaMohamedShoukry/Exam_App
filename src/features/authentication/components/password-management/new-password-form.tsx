"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import ErrorMessage from "@/shared/components/error-message";
import PasswordInput from "../../../../shared/components/password-input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  newPasswordSchema,
  ResetNewPasswordFormValues,
} from "../../lib/schemas/auth.schema";
import { useSearchParams } from "next/navigation";
import useResetPassword from "../../lib/api/mutations/useResetPassword";
import { useState } from "react";
import { IResetNewPasswordRequest } from "../../lib/types/auth";
import { useRouter } from "next/navigation";

function NewPasswordForm() {
  const router = useRouter();

  const [error, setError] = useState<string>("");

  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const resetNewPasswordMutation = useResetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetNewPasswordFormValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (passwords: ResetNewPasswordFormValues) => {
    if (!token) {
      setError("Invalid or missing reset token.");
      return;
    }

    const resetNewpasswordData: IResetNewPasswordRequest = {
      token,
      ...passwords,
    };
    resetNewPasswordMutation.mutate(resetNewpasswordData, {
      onSuccess: async () => {
        // Navigate to login and replace the current history
        router.replace("/");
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
    <form
      onSubmit={handleSubmit(onSubmit, (errors) => {
        console.log("Validation errors:", errors);
      })}
      className="flex flex-col gap-4"
    >
      <Field className="gap-px">
        <FieldLabel
          htmlFor="newPassword"
          className="font-medium text-[16px] text-gray-800"
        >
          New Password <span className="text-red-500">*</span>
        </FieldLabel>
        <PasswordInput
          id="newPassword"
          placeholder="Enter password"
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          autoComplete="new-password"
          aria-invalid={!!errors.newPassword}
          {...register("newPassword")}
        />
        <FieldError errors={[errors.newPassword]} />
      </Field>

      <Field className="gap-px">
        <FieldLabel
          htmlFor="confirmPassword"
          className="font-medium text-[16px] text-gray-800"
        >
          Confirm Password <span className="text-red-500">*</span>
        </FieldLabel>
        <PasswordInput
          id="confirmPassword"
          placeholder="Confirm password"
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          {...register("confirmPassword")}
        />
        <FieldError errors={[errors.confirmPassword]} />
      </Field>

      {/* Error Handling */}
      {resetNewPasswordMutation.isError && (
        <ErrorMessage message={resetNewPasswordMutation.error.message} />
      )}
      {error && <ErrorMessage message={error} />}

      <Button
        type="submit"
        className="mt-6 h-11.5 w-113 rounded-none border border-blue-600 bg-blue-50 hover:bg-blue-100 text-gray-800 text-sm font-medium"
        disabled={resetNewPasswordMutation.isPending}
      >
        {resetNewPasswordMutation.isPending ? "Reseting..." : "Reset Password"}
      </Button>
    </form>
  );
}

export default NewPasswordForm;

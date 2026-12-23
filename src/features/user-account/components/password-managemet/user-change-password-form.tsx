"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";

import ErrorMessage from "@/shared/components/error-message";

import PasswordInput from "@/shared/components/password-input";
import {
  ChangePasswordFormValues,
  changePasswordSchema,
} from "../../lib/schemas/user-account.schema";
import useChangePassword from "../../lib/api/mutations/useChangePassword";
function UserChangePasswordForm() {
  const changePasswordMutation = useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (passwords: ChangePasswordFormValues) => {
    changePasswordMutation.mutate(passwords, {
      onSuccess: () => {
        reset();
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
      <Field className="gap-px ">
        <FieldLabel
          htmlFor="currentPassword"
          className="font-medium font-mono text-[16px] text-gray-800"
        >
          Current Password
        </FieldLabel>
        <PasswordInput
          id="currentPassword"
          placeholder="Current password"
          className="h-11.5 w-full font-mono  rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          autoComplete="new-password"
          aria-invalid={!!errors.currentPassword}
          {...register("currentPassword")}
        />
        <FieldError errors={[errors.currentPassword]} />
      </Field>
      <hr className="mt-1.5" />
      <Field className="gap-px">
        <FieldLabel
          htmlFor="newPassword"
          className="font-medium font-mono text-[16px] text-gray-800"
        >
          New Password
        </FieldLabel>
        <PasswordInput
          id="newPassword"
          placeholder="Enter password"
          className="h-11.5 w-full font-mono rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          autoComplete="new-password"
          aria-invalid={!!errors.newPassword}
          {...register("newPassword")}
        />
        <FieldError errors={[errors.newPassword]} />
      </Field>

      <Field className="gap-px">
        <FieldLabel
          htmlFor="confirmPassword"
          className="font-medium font-mono text-[16px] text-gray-800"
        >
          Confirm Password
        </FieldLabel>
        <PasswordInput
          id="confirmPassword"
          placeholder="Confirm password"
          className="h-11.5 w-full font-mono rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          {...register("confirmPassword")}
        />
        <FieldError errors={[errors.confirmPassword]} />
      </Field>
      {/* Error Handling */}
      {changePasswordMutation.isError && (
        <ErrorMessage message={changePasswordMutation.error.message} />
      )}

      <Button
        type="submit"
        className="mt-6 h-11.5 w-full rounded-none font-mono  bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium"
        disabled={changePasswordMutation.isPending}
      >
        {changePasswordMutation.isPending ? "Updating..." : "Update Password"}
      </Button>
    </form>
  );
}

export default UserChangePasswordForm;

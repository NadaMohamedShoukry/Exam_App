"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";

import ErrorMessage from "@/shared/components/error-message";
import {
  PasswordFormValues,
  passwordSchema,
  userInfoSchema,
} from "../../lib/schemas/auth.schema";
import useRegister from "../../lib/api/mutations/useRegister";
import { REGISTRATION_INFO_KEY } from "../../lib/constants/auth.constant";
import { signIn } from "next-auth/react";
import PasswordInput from "../../../../shared/components/password-input";
import { getDashboardRoute } from "@/features/authorization/lib/get-dashboard-route";
function PasswordForm() {
  const router = useRouter();
  const registerMutation = useRegister();
  const [signInError, setSignInError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    const savedInfo = sessionStorage.getItem(REGISTRATION_INFO_KEY);
    if (!savedInfo) {
      router.replace("/create-account");
    }
  }, [router]);

  const onSubmit = (passwords: PasswordFormValues) => {
    const savedInfo = sessionStorage.getItem(REGISTRATION_INFO_KEY);

    if (!savedInfo) {
      router.replace("/create-account");
      return;
    }

    const parsedInfo = userInfoSchema.safeParse(JSON.parse(savedInfo));

    if (!parsedInfo.success) {
      router.replace("/register");
      return;
    }

    const registrationData = {
      ...parsedInfo.data,
      ...passwords,
    };
    console.log("registerationData", registrationData);

    registerMutation.mutate(registrationData, {
      onSuccess: async () => {
        // Remove registeration info
        sessionStorage.removeItem(REGISTRATION_INFO_KEY);
        // Try automatic login after registeration
        try {
          const result = await signIn("credentials", {
            username: registrationData.username,
            password: registrationData.password,
            redirect: false,
          });
          if (!result?.ok) {
            setSignInError(
              "Your account was created, but automatic login failed. Please log in.",
            );
            return;
          }
          const response = await fetch("/api/auth/session");
          const session = await response.json();

          if (session?.user?.role) {
            router.replace(getDashboardRoute(session.user.role));
            router.refresh();
          }
        } catch {
          setSignInError(
            "Your account was created, but automatic login failed. Please log in.",
          );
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
          htmlFor="password"
          className="font-medium text-[16px] text-gray-800"
        >
          Password <span className="text-red-500">*</span>
        </FieldLabel>
        <PasswordInput
          id="password"
          placeholder="Enter password"
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          {...register("password")}
        />
        <FieldError errors={[errors.password]} />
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
      {registerMutation.isError && (
        <ErrorMessage message={registerMutation.error.message} />
      )}
      {signInError && <ErrorMessage message={signInError} />}

      <Button
        type="submit"
        className="mt-6 h-11.5 w-113 rounded-none border border-blue-600 bg-blue-50 hover:bg-blue-100 text-gray-800 text-sm font-medium"
        disabled={registerMutation.isPending}
      >
        {registerMutation.isPending ? "Registering..." : "Register"}
      </Button>
    </form>
  );
}

export default PasswordForm;

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";

import Error from "@/shared/components/error";
import {
  PasswordFormValues,
  passwordSchema,
  UserInfoFormValues,
  userInfoSchema,
} from "../../lib/schemas/auth.schema";
import useRegister from "../../lib/api/mutations/useRegister";
import { REGISTRATION_INFO_KEY } from "../../lib/constants/auth.constant";
import { signIn } from "next-auth/react";
import PasswordInput from "../password-input";
function PasswordForm() {
  const router = useRouter();
  const registerMutation = useRegister();
  const [signInError, setSignInError] = useState<string | null>(null);
  const [userInfo] = useState<UserInfoFormValues | null>(() => {
    const savedInfo = sessionStorage.getItem(REGISTRATION_INFO_KEY);

    if (!savedInfo) return null;

    try {
      const parsedInfo = userInfoSchema.safeParse(JSON.parse(savedInfo));

      if (!parsedInfo.success) {
        sessionStorage.removeItem(REGISTRATION_INFO_KEY);
        return null;
      }

      return parsedInfo.data;
    } catch {
      sessionStorage.removeItem(REGISTRATION_INFO_KEY);
      return null;
    }
  });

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
    if (!userInfo) {
      router.replace("/create-account");
    }
  }, [userInfo, router]);

  const onSubmit = (passwords: PasswordFormValues) => {
    if (!userInfo) return;

    const registrationData = {
      ...userInfo,
      ...passwords,
    };
    console.log("registerationData", registrationData);

    registerMutation.mutate(registrationData, {
      onSuccess: async () => {
        sessionStorage.removeItem(REGISTRATION_INFO_KEY);
        try {
          const result = await signIn("credentials", {
            email: registrationData.email,
            password: registrationData.password,
            redirect: false,
            callbackUrl: "/student",
          });
          if (!result?.ok) {
            setSignInError(
              "Your account was created, but automatic login failed. Please log in.",
            );
            return;
          }
          // TODO: Will remove /student and replace it
          router.replace(result.url ?? "/student");
        } catch {
          setSignInError(
            "Your account was created, but automatic login failed. Please log in.",
          );
        }
      },
    });
  };

  if (!userInfo) return null;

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

      {registerMutation.isError && (
        <Error message={registerMutation.error.message} />
      )}
      {signInError && <Error message={signInError} />}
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

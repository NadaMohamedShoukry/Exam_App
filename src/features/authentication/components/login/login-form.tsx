"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";

import ErrorMessage from "@/shared/components/error-message";
import { loginSchema, LoginFormValues } from "../../lib/schemas/auth.schema";
import Link from "next/link";
import PasswordInput from "../../../../shared/components/password-input";
import { getDashboardRoute } from "@/features/authorization/lib/get-dashboard-route";

function LoginForm() {
  const router = useRouter();

  const [signInError, setSignInError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setSignInError(null);
    setIsPending(true);

    try {
      const result = await signIn("credentials", {
        username: data.username,
        password: data.password,
        redirect: false,
      });
      console.log("NextAuth signIn result:", result);
      if (!result?.ok || result.error) {
        setSignInError("Invalid username or password.");
        return;
      }
      const response = await fetch("/api/auth/session");
      const session = await response.json();

      if (session?.user?.role) {
        router.replace(getDashboardRoute(session.user.role));
        router.refresh();
      }
    } catch {
      setSignInError("Something went wrong. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Field className="gap-px ">
        <FieldLabel
          htmlFor="username"
          className="font-medium text-[16px] text-gray-800"
        >
          Username <span className="text-red-500">*</span>
        </FieldLabel>

        <Input
          id="username"
          type="text"
          placeholder="Enter username"
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0"
          autoComplete="username"
          aria-invalid={!!errors.username}
          {...register("username")}
        />

        <FieldError className="" errors={[errors.username]} />
      </Field>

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
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          {...register("password")}
        />

        <FieldError errors={[errors.password]} />
      </Field>
      <Link
        href="/forgot-password"
        className="text-blue-600 text-sm font-medium hover:underline ml-auto"
      >
        Forgot your password?
      </Link>
      {signInError && <ErrorMessage message={signInError} />}

      <Button
        type="submit"
        className="mt-6 h-11.5 w-113 rounded-none border border-blue-600 bg-blue-50 text-gray-800 text-sm font-medium hover:bg-blue-100"
        disabled={isPending}
      >
        {isPending ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}

export default LoginForm;

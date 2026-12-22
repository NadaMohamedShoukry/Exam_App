"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import ErrorMessage from "@/shared/components/error-message";
import useCreateAccount from "../../lib/api/mutations/useCreateAccount";
import { Button } from "@/components/ui/button";

import {
  VerifyEmailFormValues,
  verifyEmailSchema,
} from "../../lib/schemas/auth.schema";
import useVerifyEmail from "../../lib/api/mutations/useVerifyEmail";
import TimerReset from "@/shared/components/timer-reset";

type VerifyEmailFormProps = {
  email: string;
};
function VerifyEmailForm({ email }: VerifyEmailFormProps) {
  const router = useRouter();

  const verifyEmailMutation = useVerifyEmail();
  const createAccountMutation = useCreateAccount();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email,
      code: "",
    },
  });

  const onSubmit = async (data: VerifyEmailFormValues) => {
    console.log("verify inside onSubmit");
    verifyEmailMutation.mutate(data, {
      onSuccess: () => {
        console.log("on success verify");
        router.push(`/register?email=${encodeURIComponent(data.email)}`);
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

  const handleReset = async () => {
    createAccountMutation.mutate({ email });
    reset({ email: "", code: "" });
    verifyEmailMutation.reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Controller
        name="code"
        control={control}
        render={({ field }) => (
          <InputOTP
            maxLength={6}
            value={field.value}
            onChange={field.onChange}
            containerClassName="justify-center gap-2.5 "
          >
            {Array.from({ length: 6 }, (_, index) => (
              <InputOTPGroup key={index}>
                <InputOTPSlot
                  className="w-10 h-10 border first:rounded-none last:rounded-none "
                  index={index}
                />
              </InputOTPGroup>
            ))}
          </InputOTP>
        )}
      />

      {/* Error Handling */}
      {errors.email && <ErrorMessage message={errors.email.message} />}
      {verifyEmailMutation.isError && (
        <ErrorMessage message={verifyEmailMutation.error.message} />
      )}

      {/* Interactive Reset and Timer so it is in a client component*/}
      <TimerReset
        onResend={handleReset}
        time={60}
        message="You can request another code in"
      />
      <Button
        className="mt-6 h-11.5 w-113 rounded-none border border-blue-600 bg-blue-50 hover:bg-blue-100 text-gray-800 text-sm font-medium"
        type="submit"
        disabled={verifyEmailMutation.isPending}
      >
        {verifyEmailMutation.isPending ? "Sending..." : "Verify Code"}
      </Button>
    </form>
  );
}

export default VerifyEmailForm;

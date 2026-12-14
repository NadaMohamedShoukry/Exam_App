"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import {
  VerifyOtpFormValues,
  verifyOtpSchema,
} from "../../lib/schemas/auth.schema";
import useVerifyOtp from "../../lib/api/mutations/useVerifyOtp";
import Error from "@/shared/components/error";
import useCreateAccount from "../../lib/api/mutations/useCreateAccount";
import { Button } from "@/components/ui/button";
import TimerReset from "../timer-reset";

type VerifyOtpFormProps = {
  email: string;
};
function VerifyOtpForm({ email }: VerifyOtpFormProps) {
  const router = useRouter();
  const verifyOtoMutation = useVerifyOtp();
  const createAccountMutation = useCreateAccount();
  const {
    control,
    handleSubmit,

    reset,
    formState: { errors },
  } = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      email,
      code: "",
    },
  });

  const onSubmit = async (data: VerifyOtpFormValues) => {
    console.log("verify inside onSubmit");
    verifyOtoMutation.mutate(data, {
      onSuccess: () => {
        console.log("on success verify");
        router.push(`/register`);
      },
    });
  };
  const handleReset = async () => {
    createAccountMutation.mutate({ email });
    reset({ email: "", code: "" });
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
      {errors.email && <Error message={errors.email.message} />}
      {verifyOtoMutation.isError && (
        <Error message={verifyOtoMutation.error.message} />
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
        disabled={verifyOtoMutation.isPending}
      >
        {verifyOtoMutation.isPending ? "Sending..." : "Verify Code"}
      </Button>
    </form>
  );
}

export default VerifyOtpForm;

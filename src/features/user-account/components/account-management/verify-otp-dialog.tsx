"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import ErrorMessage from "@/shared/components/error-message";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChangeEmailRequestFormValues,
  changeEmailRequestSchema,
  VerifyOtpFormValues,
  verifyOtpSchema,
} from "../../lib/schemas/user-account.schema";
import useChangeEmailRequest from "../../lib/api/mutations/useChangeEmailRequest";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import TimerReset from "@/shared/components/timer-reset";
import useVerifyOtp from "../../lib/api/mutations/useVerifyOtp";
import Link from "next/link";
type VerifyOtpDialogProps = {
  email: string;
  onClose: () => void;
};

function VerifyOtpDialog({ email, onClose }: VerifyOtpDialogProps) {
  const verifyOtpMutation = useVerifyOtp();
  const changeEmailRequestMutation = useChangeEmailRequest();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      code: "",
    },
  });

  const onSubmit = async (code: VerifyOtpFormValues) => {
    console.log("verify inside onSubmit");
    verifyOtpMutation.mutate(code, {
      onSuccess: () => onClose(),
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
    changeEmailRequestMutation.mutate(
      { newEmail: email },
      {
        onSuccess: () => {
          reset();
          verifyOtpMutation.reset();
        },
      },
    );
  };
  // to set the error with verify error or change eamil error
  // if there is not error error is null or undefined
  const error = verifyOtpMutation.error ?? changeEmailRequestMutation.error;
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-sm lg:max-w-144.75 sm:h-sm lg:h-[505.14px] rounded-none ">
        <DialogHeader className="px-6 space-y-4">
          <div className="flex flex-col gap-2.5">
            <Image
              src="/progress_email_2.jpg"
              alt={"progress-email-2"}
              width={507}
              height={34.14}
            />
            <DialogTitle className="text-gray-800 text-3xl font-bold">
              Change Email
            </DialogTitle>
          </div>
          <DialogDescription className="text-blue-600 font-bold text-2xl">
            <p>Verify OTP</p>
            <div className="text-[16px] font-medium ">
              <p className="text-gray-500">
                Please enter the 6-digits code we have sent to:{" "}
                <span className="text-gray-800">{email}.</span>
                <Link
                  href="dashboard/account"
                  className="ml-2 text-blue-600 underline"
                >
                  Edit
                </Link>
              </p>
            </div>
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col ">
          <div className="px-6 space-y-6">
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
            {error && <ErrorMessage message={error.message} />}
            {errors.code && <ErrorMessage message={errors.code.message} />}

            {/* Interactive Reset and Timer so it is in a client component*/}
            <TimerReset
              onResend={handleReset}
              time={60}
              message="You can request another code in"
            />
          </div>
          <DialogFooter className="mt-auto h-23.5 p-6">
            <Button
              className=" h-11.5 w-full rounded-none  bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium"
              type="submit"
              disabled={verifyOtpMutation.isPending}
            >
              {verifyOtpMutation.isPending ? "Sending..." : "Verify Code"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default VerifyOtpDialog;

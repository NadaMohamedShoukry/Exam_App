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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChangeEmailRequestFormValues,
  changeEmailRequestSchema,
} from "../../lib/schemas/user-account.schema";
import useChangeEmailRequest from "../../lib/api/mutations/useChangeEmailRequest";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Image from "next/image";

type ChangeEmailDialogProps = {
  onClose: () => void;
  onNext: (email: string) => void;
};

function ChangeEmailDialog({ onClose, onNext }: ChangeEmailDialogProps) {
  const changeEmailRequestMutation = useChangeEmailRequest();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangeEmailRequestFormValues>({
    resolver: zodResolver(changeEmailRequestSchema),
    defaultValues: {
      newEmail: "",
    },
  });

  const onSubmit = async (email: ChangeEmailRequestFormValues) => {
    changeEmailRequestMutation.mutate(email, {
      onSuccess: () => onNext(email.newEmail),
    });
    //  {
    //   onSuccess: () => {
    //     router.push(
    //       `/create-account/verify-email?email=${encodeURIComponent(data.email)}`,
    //     );
    //   },
    //   onError: (error: unknown) => {
    //     if (error instanceof Error) {
    //       console.error(error.message);
    //     } else {
    //       console.error("An unexpected error occurred:", error);
    //     }
    //   },
    // }
  };
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-sm lg:max-w-144.75 sm:h-sm lg:h-103 rounded-none ">
        <DialogHeader className="px-6 space-y-7.5">
          <div className="flex flex-col gap-2.5">
            <Image
              src="/progress_email_1.jpg"
              alt={"progress-email-1"}
              width={507}
              height={34.14}
            />
            <DialogTitle className="text-gray-800 text-3xl font-bold">
              Change Email
            </DialogTitle>
          </div>
          <DialogDescription className="text-blue-600 font-bold text-2xl ">
            Enter your new email.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col ">
          <div className="px-6 py-7.5">
            <Field className="gap-px  ">
              <FieldLabel
                htmlFor="email"
                className="font-medium font-mono text-[16px] text-gray-800"
              >
                Email
              </FieldLabel>
              <Input
                id="email"
                className="h-11.5  rounded-none border-gray-200 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0"
                type="email"
                placeholder="Enter your email"
                aria-invalid={!!errors.newEmail}
                {...register("newEmail")}
              />
              <FieldError errors={[errors.newEmail]} />
            </Field>

            {/* Error Handling */}
            {changeEmailRequestMutation.isError && (
              <ErrorMessage
                message={changeEmailRequestMutation.error.message}
              />
            )}
          </div>
          <DialogFooter className="mt-auto h-23.5 p-6">
            <Button
              className=" h-11.5 w-full  rounded-none bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium"
              type="submit"
              disabled={changeEmailRequestMutation.isPending}
            >
              {changeEmailRequestMutation.isPending ? "Sending..." : "Next  >"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ChangeEmailDialog;

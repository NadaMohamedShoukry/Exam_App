"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  userAccountFormSchema,
  UserAccountFormValues,
} from "../../lib/schemas/user-account.schema";
import useAccount from "../../lib/api/queries/useAccount";
import useUpdateAccount from "../../lib/api/mutations/useUpdateAccount";
import { PencilLine } from "lucide-react";
type UserAccountFormProps = {
  onChangeEmail: () => void;
  onDeleteAccount: () => void;
};

function UserAccountForm({
  onChangeEmail,
  onDeleteAccount,
}: UserAccountFormProps) {
  const router = useRouter();

  const { data, isPending, isError, error } = useAccount();
  const updateAccountMutation = useUpdateAccount();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserAccountFormValues>({
    resolver: zodResolver(userAccountFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      phone: "",
      // profilePhoto: "",
    },
  });
  useEffect(() => {
    if (data?.payload.user) {
      const user = data.payload.user;

      reset({
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        phone: user.phone,
      });
    }
  }, [data, reset]);

  // TODO : handle error and loading states
  if (isPending) return <p>Loading profile...</p>;
  if (isError) return <p>{error.message}</p>;
  const onSubmit = (userAccount: UserAccountFormValues) => {
    console.log(userAccount);
    const { email, username, ...requestData } = userAccount;
    updateAccountMutation.mutate(requestData, {
      onError: (error) => {
        console.log("Error happened", error);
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
      <div className="grid grid-cols-2 gap-4">
        {/* First Name */}
        <Field className="gap-px">
          <FieldLabel
            htmlFor="firstName"
            className="font-medium text-[16px] font-mono text-gray-800"
          >
            First Name <span className="text-red-500">*</span>
          </FieldLabel>
          <Input
            id="firstName"
            placeholder="First name"
            className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0"
            aria-invalid={!!errors.firstName}
            {...register("firstName")}
          />
          <FieldError errors={[errors.firstName]} />
        </Field>
        {/* Last Name */}
        <Field className="gap-px">
          <FieldLabel
            htmlFor="lastName"
            className="font-medium font-mono text-[16px] text-gray-800"
          >
            Last Name <span className="text-red-500">*</span>
          </FieldLabel>
          <Input
            id="lastName"
            placeholder="Last name"
            className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
            aria-invalid={!!errors.lastName}
            {...register("lastName")}
          />
          <FieldError errors={[errors.lastName]} />
        </Field>
      </div>
      {/* User Name */}
      <Field className="gap-px">
        <FieldLabel
          htmlFor="username"
          className="font-medium font-mono text-[16px] text-gray-800"
        >
          Username <span className="text-red-500">*</span>
        </FieldLabel>
        <Input
          id="username"
          placeholder="Username"
          disabled
          className="h-11.5 w-113 rounded-none border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          aria-invalid={!!errors.username}
          {...register("username")}
        />
        <FieldError errors={[errors.username]} />
      </Field>
      {/* Email */}
      <Field className="gap-px">
        <div className="flex">
          <FieldLabel
            htmlFor="email"
            className="font-medium font-mono text-[16px] text-gray-800"
          >
            Email <span className="text-red-500">*</span>
          </FieldLabel>
          <Button
            type="button" // prevents the button from submitting the form
            onClick={onChangeEmail}
            className="ml-auto bg-white hover:bg-white rounded-none text-blue-600 hover:text-blue-800 font-mono font-medium text-sm"
          >
            <PencilLine className="size-4" />
            Change
          </Button>
        </div>
        <Input
          id="email"
          placeholder="Email"
          disabled
          className="h-11.5 w-113 rounded-none border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        <FieldError errors={[errors.email]} />
      </Field>
      {/* Phone */}
      <Field className="gap-px">
        <FieldLabel
          htmlFor="phone"
          className="font-medium font-mono text-[16px] text-gray-800"
        >
          Phone <span className="text-red-500">*</span>
        </FieldLabel>
        <Input
          id="phone"
          type="tel"
          placeholder="Phone number"
          className="h-11.5 w-113 rounded-none border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          aria-invalid={!!errors.phone}
          {...register("phone")}
        />
        <FieldError errors={[errors.phone]} />
      </Field>

      {/* Buttons */}
      <div className="w-full grid grid-cols-2 gap-3.5 pt-4 text-sm font-mono font-medium">
        <Button
          type="button"
          onClick={onDeleteAccount}
          className="mt-6 h-11.5 rounded-none bg-red-50 hover:bg-red-100 text-red-600  "
        >
          Delete My Account
        </Button>
        <Button
          type="submit"
          disabled={updateAccountMutation.isPending}
          className="mt-6 h-11.5 rounded-none  bg-blue-600 hover:bg-blue-400 text-white"
        >
          {updateAccountMutation.isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

export default UserAccountForm;

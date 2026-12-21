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

function UserAccountForm() {
  const router = useRouter();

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
    },
  });

  const onSubmit = (userAccount: UserAccountFormValues) => {
    console.log(userAccount);
    // if (!email) {
    //   router.replace("create-account");
    //   return;
    // }
    // const registerationInfo = {
    //   email,
    //   ...userInfo,
    // };

    // sessionStorage.setItem(
    //   REGISTRATION_INFO_KEY,
    //   JSON.stringify(registerationInfo),
    // );
    // //TODO: Check this
    // router.push(`register/password?email=${encodeURIComponent(email)}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <Field className="gap-px">
          <FieldLabel
            htmlFor="firstName"
            className="font-medium text-[16px] text-gray-800"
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

        <Field className="gap-px">
          <FieldLabel
            htmlFor="lastName"
            className="font-medium text-[16px] text-gray-800"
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

      <Field className="gap-px">
        <FieldLabel
          htmlFor="username"
          className="font-medium text-[16px] text-gray-800"
        >
          Username <span className="text-red-500">*</span>
        </FieldLabel>
        <Input
          id="username"
          placeholder="Username"
          className="h-11.5 w-113 rounded-none border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          aria-invalid={!!errors.username}
          {...register("username")}
        />
        <FieldError errors={[errors.username]} />
      </Field>
      <Field className="gap-px">
        <FieldLabel
          htmlFor="email"
          className="font-medium text-[16px] text-gray-800"
        >
          Email <span className="text-red-500">*</span>
        </FieldLabel>
        <Input
          id="email"
          placeholder="Email"
          className="h-11.5 w-113 rounded-none border-gray-200 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        <FieldError errors={[errors.email]} />
      </Field>
      <Field className="gap-px">
        <FieldLabel
          htmlFor="phone"
          className="font-medium text-[16px] text-gray-800"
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
      <div className="w-full grid grid-cols-2 gap-3.5 pt-4 text-sm font-mono font-medium">
        <Button
          type="submit"
          className="mt-6 h-11.5 rounded-none bg-red-50 hover:bg-red-100 text-red-600  "
        >
          Delete My Account
        </Button>
        <Button
          type="submit"
          className="mt-6 h-11.5 rounded-none  bg-blue-600 hover:bg-blue-400 text-white"
        >
          Save Changes
        </Button>
      </div>
    </form>
  );
}

export default UserAccountForm;

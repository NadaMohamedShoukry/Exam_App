"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  UserInfoFormValues,
  userInfoSchema,
} from "../../lib/schemas/auth.schema";
import { REGISTRATION_INFO_KEY } from "../../lib/constants/auth.constant";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

function UserInfoForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserInfoFormValues>({
    resolver: zodResolver(userInfoSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      phone: "",
    },
  });

  useEffect(() => {
    const savedInfo = sessionStorage.getItem(REGISTRATION_INFO_KEY);

    if (!savedInfo) return;

    try {
      const parsedInfo = userInfoSchema.safeParse(JSON.parse(savedInfo));

      if (parsedInfo.success) {
        reset(parsedInfo.data);
      } else {
        sessionStorage.removeItem(REGISTRATION_INFO_KEY);
      }
    } catch {
      sessionStorage.removeItem(REGISTRATION_INFO_KEY);
    }
  }, [reset]);

  const onSubmit = (values: UserInfoFormValues) => {
    sessionStorage.setItem(REGISTRATION_INFO_KEY, JSON.stringify(values));
    //TODO: Check this
    router.push("register/password");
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
          type="email"
          placeholder="Email"
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 aria-invalid:ring-0 aria-invalid:ring-offset-0 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          autoComplete="email"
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

      <Button
        type="submit"
        className="mt-6 h-11.5 w-113 rounded-none border border-blue-600 bg-blue-50 hover:bg-blue-100 text-gray-800 text-sm font-medium"
      >
        Next
      </Button>
    </form>
  );
}

export default UserInfoForm;

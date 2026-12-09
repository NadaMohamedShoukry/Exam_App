"use client";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateAccountFormValues,
  createAccountSchema,
} from "../lib/schemas/auth.schema";
import { createAccountAction } from "../lib/actions/auth.action";
import { Field, FieldLabel } from "@/components/ui/field";
function CreateAccountForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateAccountFormValues>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: CreateAccountFormValues) => {
    const result = await createAccountAction(data);

    if (!result.success) {
      setError("root", {
        message: result.message,
      });
      return;
    }

    router.push(`/verify-otp`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Field className="gap-px">
        <FieldLabel
          htmlFor="email-to-create-account"
          className="font-medium text-[16px] text-gray-800"
        >
          Email
        </FieldLabel>
        <Input
          id="email-to-create-account"
          className="h-11.5 w-113 rounded-none border-gray-200 placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
        />
      </Field>
      {errors.email && <p>{errors.email.message}</p>}

      {errors.root && <p>{errors.root.message}</p>}

      <button
        className="mt-6 h-11.5 w-113 border border-blue-600 bg-blue-50 text-gray-800 text-sm font-medium"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Next  >"}
      </button>
    </form>
  );
}
export default CreateAccountForm;

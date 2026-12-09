"use server";
import { redirect } from "next/navigation";
import { createAccount } from "../api/auth.api";
import { ICreateAccountRequest } from "../types/auth";
import { createAccountSchema } from "../schemas/auth.schema";

export async function createAccountAction(values: ICreateAccountRequest) {
  const validation = createAccountSchema.safeParse(values);
  console.log(validation);
  if (!validation.success) {
    console.log(validation.error?.issues);
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }
  //   let destination: string;

  try {
    const res = await createAccount(validation.data);
    return {
      success: true,
      message: res.message || "OTP sent successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to send OTP. Please try again.",
    };
  }

  //   redirect(destination);
}

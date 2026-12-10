"use server";

import { createAccount, verifyOtp } from "../api/auth.api";
import { ICreateAccountRequest } from "../types/auth";
import { createAccountSchema, verifyOtpSchema } from "../schemas/auth.schema";

export async function createAccountAction(values: ICreateAccountRequest) {
  const validation = createAccountSchema.safeParse(values);
  console.log(validation);
  if (!validation.success) {
    console.log(validation.error?.issues);
    return {
      success: false,
      // message: "Please enter a valid email address.",
      message: validation.error.issues[0].message,
    };
  }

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
}

export async function verifyOtpAction(values: ICreateAccountRequest) {
  console.log("2. Action started:", values);

  const validation = verifyOtpSchema.safeParse(values);

  if (!validation.success) {
    console.log(validation.error?.issues);
    return {
      success: false,
      message: "Please enter a valid otp.",
    };
  }

  try {
    console.log("3. Calling verifyOtp service");
    const res = await verifyOtp(validation.data);
    console.log("Service response:", res);

    return {
      success: true,
      message: res.message || "Email verified successfully.",
    };
  } catch (error) {
    console.error("Verification action error:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to verify email. Please try again.",
    };
  }
}

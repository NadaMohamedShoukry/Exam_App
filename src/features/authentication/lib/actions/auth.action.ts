"use server";

import {
  createAccount,
  forgotPassword,
  register,
  resetNewPassword,
  verifyEmail,
} from "../api/auth.api";
import {
  ICreateAccountRequest,
  IForgotPasswordRequest,
  IResetNewPasswordRequest,
  IVerifyEmailRequest,
} from "../types/auth";
import {
  createAccountSchema,
  forgotPasswordRequestSchema,
  forgotPasswordSchema,
  newPasswordSchema,
  RegisterFormValues,
  registerSchema,
  resetNewPasswordRequestSchema,
  verifyEmailSchema,
} from "../schemas/auth.schema";

export async function createAccountAction(values: ICreateAccountRequest) {
  const validation = createAccountSchema.safeParse(values);
  console.log(validation);
  if (!validation.success) {
    console.log(validation.error?.issues);
    return {
      success: false,
      // message: "Please enter a valid email address.",
      message: validation.error.issues[0].message || "Invalid data!",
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

export async function verifyEmailAction(values: IVerifyEmailRequest) {
  console.log("2. Action started:", values);

  const validation = verifyEmailSchema.safeParse(values);

  if (!validation.success) {
    console.log(validation.error?.issues);
    return {
      success: false,
      // message: "Please enter a valid otp.",
      message: validation.error.issues[0].message || "Invalid otp!",
    };
  }

  try {
    console.log("3. Calling verifyOtp service");
    const res = await verifyEmail(validation.data);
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

export async function registerAction(values: RegisterFormValues) {
  const validation = registerSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Invalid form data.",
    };
  }

  try {
    const res = await register(values);

    return {
      success: true,
      message: "Account created successfully.",
      data: res,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to create your account. Please try again.",
    };
  }
}

export async function forgotPasswordAction(values: IForgotPasswordRequest) {
  const validation = forgotPasswordRequestSchema.safeParse(values);
  console.log(validation);
  if (!validation.success) {
    console.log(validation.error?.issues);
    return {
      success: false,
      // message: "Please enter a valid email address.",
      message: validation.error.issues[0].message || "Invalid data!",
    };
  }

  try {
    const res = await forgotPassword(validation.data);
    return {
      success: true,
      message: res.message || "Token sent successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to send token. Please try again.",
    };
  }
}

export async function resetNewPasswordAction(values: IResetNewPasswordRequest) {
  const validation = resetNewPasswordRequestSchema.safeParse(values);
  console.log(validation);
  if (!validation.success) {
    console.log(validation.error?.issues);
    return {
      success: false,
      // message: "Please enter a valid email address.",
      message: validation.error.issues[0].message || "Invalid data!",
    };
  }

  try {
    const res = await resetNewPassword(validation.data);
    return {
      success: true,
      message: res.message || "Password reset successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to reset your password. Please try again.",
    };
  }
}

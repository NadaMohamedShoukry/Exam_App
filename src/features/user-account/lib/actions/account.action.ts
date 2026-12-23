"use server";

import { getServerSession } from "next-auth";
import {
  changeEmailRequest,
  changePassword,
  deleteAccount,
  updateAccount,
  verifyOtp,
} from "../api/account.api";
import {
  IChangeEmailRequest,
  IChangePasswordRequest,
  IUpdateAccountRequest,
  IVerifyOtpRequest,
} from "../types/account";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { getAccessToken } from "@/features/authorization/lib/get-access-token";
import {
  changeEmailRequestSchema,
  changePasswordSchema,
  userAccountRequestFormSchema,
  verifyOtpSchema,
} from "../schemas/user-account.schema";

export async function updateAccountAction(userData: IUpdateAccountRequest) {
  try {
    //  Authenticated or not
    const session = await getServerSession(authOptions);
    console.log("Session", session);
    const sessionToken = await getAccessToken();
    console.log("Token", sessionToken);
    if (!session?.user || !sessionToken) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    // Validation
    const validation = userAccountRequestFormSchema.safeParse(userData);
    console.log(validation);
    if (!validation.success) {
      console.log(validation.error?.issues);
      return {
        success: false,
        // message: "Please enter a valid email address.",
        message: validation.error.issues[0].message || "Invalid data!",
      };
    }

    // Send request to api function
    const response = await updateAccount(sessionToken, userData);

    return {
      success: true,
      data: response.payload,
      message: response.message ?? "Account updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update account data.",
    };
  }
}

export async function changeEmailRequestAction(userData: IChangeEmailRequest) {
  try {
    //  Authenticated or not
    const session = await getServerSession(authOptions);

    const sessionToken = await getAccessToken();

    if (!session?.user || !sessionToken) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    // Validation
    const validation = changeEmailRequestSchema.safeParse(userData);
    console.log(validation);
    if (!validation.success) {
      console.log(validation.error?.issues);
      return {
        success: false,
        // message: "Please enter a valid email address.",
        message: validation.error.issues[0].message || "Invalid data!",
      };
    }

    // Sending request to api function
    const response = await changeEmailRequest(sessionToken, userData);
    return {
      success: true,
      data: response,
      message: response.message ?? "Verification code sent successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to send verification code.",
    };
  }
}

export async function verifyOtpAction(code: IVerifyOtpRequest) {
  try {
    //  Authenticated or not
    const session = await getServerSession(authOptions);

    const sessionToken = await getAccessToken();

    if (!session?.user || !sessionToken) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    // Validation
    const validation = verifyOtpSchema.safeParse(code);
    console.log(validation);
    if (!validation.success) {
      console.log(validation.error?.issues);
      return {
        success: false,
        // message: "Please enter a valid email address.",
        message: validation.error.issues[0].message || "Invalid data!",
      };
    }

    // Sending request to api function
    const response = await verifyOtp(sessionToken, code);
    return {
      success: true,
      data: response,
      message: response.message ?? "Email changed successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to change email.",
    };
  }
}

export async function changePasswordAction(passwords: IChangePasswordRequest) {
  try {
    //  Authenticated or not
    const session = await getServerSession(authOptions);

    const sessionToken = await getAccessToken();

    if (!session?.user || !sessionToken) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    // Validation
    const validation = changePasswordSchema.safeParse(passwords);
    console.log(validation);
    if (!validation.success) {
      console.log(validation.error?.issues);
      return {
        success: false,
        message: validation.error.issues[0].message || "Invalid data!",
      };
    }

    // Sending request to api function
    const response = await changePassword(sessionToken, passwords);
    return {
      success: true,
      data: response,
      message: response.message ?? "Password changed successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to change password.",
    };
  }
}

export async function deleteAccountAction() {
  try {
    //  Authenticated or not
    const session = await getServerSession(authOptions);

    const sessionToken = await getAccessToken();

    if (!session?.user || !sessionToken) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    // Sending request to api function
    const response = await deleteAccount(sessionToken);
    return {
      success: true,
      data: response,
      message: response.message ?? "Account deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete your account.",
    };
  }
}

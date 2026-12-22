"use server";

import { getServerSession } from "next-auth";
import { updateAccount } from "../api/account.api";
import { UpdateAccountRequest } from "../types/account";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { getAccessToken } from "@/features/authorization/lib/get-access-token";

export async function updateAccountAction(userData: UpdateAccountRequest) {
  try {
    // 1 - Authenticated or not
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

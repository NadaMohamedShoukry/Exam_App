"use server";

import { getServerSession } from "next-auth";
import { hasPermission } from "@/features/authorization/rbac/rbac";

import { getAccessToken } from "@/features/authorization/lib/get-access-token";
import { authOptions } from "@/features/authentication/lib/options/auth.options";
import { DiplomaFormValues, diplomaSchema } from "../schemas/diplomas.schema";
import { createDiploma, deleteDiploma, editDiploma } from "../api/diplomas.api";

export async function saveDiplomaAction(
  values: DiplomaFormValues,
  diplomaId?: string,
) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = diplomaId ? "diplomas:update" : "diplomas:create";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2. is the data valid?
  const result = diplomaSchema.safeParse(values);
  if (!result.success) return { success: false, message: "Invalid data" };

  // 3. send it to Express
  try {
    if (diplomaId) {
      await editDiploma(token, diplomaId, result.data);
    } else {
      await createDiploma(token, result.data);
    }

    return { success: true, message: "Diploma saved successfully" };
  } catch {
    return { success: false, message: "Could not save the diploma" };
  }
}

export async function deleteDiplomaAction(diplomaId: string) {
  // 1. is this user allowed?
  const session = await getServerSession(authOptions);
  const token = await getAccessToken();
  const permission = "diplomas:delete";

  if (
    !token ||
    !session?.user.role ||
    !hasPermission(session.user.role, permission)
  ) {
    return { success: false, message: "You are not allowed to do this" };
  }

  // 2. send it to Express
  try {
    const res = await deleteDiploma(token, diplomaId);

    return {
      success: true,
      message: res.message || "Diploma deleted successfully",
    };
  } catch {
    return { success: false, message: "Could not delete the diploma" };
  }
}

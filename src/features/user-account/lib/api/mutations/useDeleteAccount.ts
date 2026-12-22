"use client";
import { useMutation } from "@tanstack/react-query";
import { deleteAccountAction } from "../../actions/account.action";
import { signOut } from "next-auth/react";

function useDeleteAccount() {
  return useMutation({
    mutationFn: async () => {
      const result = await deleteAccountAction();
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () => signOut({ callbackUrl: "/" }),
  });
}

export default useDeleteAccount;

"use client";
import { useMutation } from "@tanstack/react-query";
import { deleteAccountAction } from "../../actions/account.action";
import { signOut } from "next-auth/react";
import toast from "react-hot-toast";

function useDeleteAccount() {
  return useMutation({
    mutationFn: async () => {
      const result = await deleteAccountAction();
      if (!result.success) toast.error(result.message);
      else toast.success(result.message);
      return result;
    },
    onSuccess: () => signOut({ callbackUrl: "/" }),
  });
}

export default useDeleteAccount;

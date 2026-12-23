import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAccountAction } from "../../actions/account.action";
import { IUpdateAccountRequest } from "../../types/account";
import toast from "react-hot-toast";

function useUpdateAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values: IUpdateAccountRequest) => {
      const result = await updateAccountAction(values);
      console.log("After action", result);
      return result;
    },

    onSuccess: async (result) => {
      if (!result.success) toast.error(result.message);
      else toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: ["user-account"],
      });
    },
  });
}

export default useUpdateAccount;

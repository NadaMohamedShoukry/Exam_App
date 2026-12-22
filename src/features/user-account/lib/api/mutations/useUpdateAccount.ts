import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAccountAction } from "../../actions/account.action";
import { UpdateAccountRequest } from "../../types/account";

function useUpdateAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values: UpdateAccountRequest) => {
      const result = await updateAccountAction(values);
      console.log("After action", result);
      return result;
    },

    onSuccess: async (result) => {
      if (!result.success) throw new Error(result.message);

      await queryClient.invalidateQueries({
        queryKey: ["account"],
      });
    },
  });
}

export default useUpdateAccount;

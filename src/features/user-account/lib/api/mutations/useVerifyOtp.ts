import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IVerifyOtpRequest } from "../../types/account";
import { verifyOtpAction } from "../../actions/account.action";

function useVerifyOtp() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: IVerifyOtpRequest) => {
      console.log("Before action");
      const result = await verifyOtpAction(code);
      console.log("After action", result);
      return result;
    },
    onSuccess: async (result) => {
      if (!result.success) throw new Error(result.message);

      await queryClient.invalidateQueries({
        queryKey: ["user-account"],
      });
    },
  });
}

export default useVerifyOtp;

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IVerifyOtpRequest } from "../../types/account";
import { verifyOtpAction } from "../../actions/account.action";
import toast from "react-hot-toast";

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
      await queryClient.invalidateQueries({
        queryKey: ["user-account"],
      });
      if (!result.success) toast.error(result.message);
      else toast.success(result.message);
    },
  });
}

export default useVerifyOtp;

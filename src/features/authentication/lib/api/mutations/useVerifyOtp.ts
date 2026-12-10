import { useMutation } from "@tanstack/react-query";
import { VerifyOtpFormValues } from "../../schemas/auth.schema";
import { verifyOtpAction } from "../../actions/auth.action";

function useVerifyOtp() {
  return useMutation({
    mutationFn: async (values: VerifyOtpFormValues) => {
      console.log("1. Mutation started");
      const result = await verifyOtpAction(values);
      console.log("4. Action result:", result);
      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("5. Mutation succeeded");

      return result;
    },
  });
}

export default useVerifyOtp;

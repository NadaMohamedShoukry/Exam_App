import { useMutation } from "@tanstack/react-query";
import { VerifyEmailFormValues } from "../../schemas/auth.schema";
import { verifyEmailAction } from "../../actions/auth.action";

function useVerifyEmail() {
  return useMutation({
    mutationFn: async (values: VerifyEmailFormValues) => {
      console.log("1. Mutation started");
      const result = await verifyEmailAction(values);
      console.log("4. Action result:", result);
      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("5. Mutation succeeded");

      return result;
    },
  });
}

export default useVerifyEmail;

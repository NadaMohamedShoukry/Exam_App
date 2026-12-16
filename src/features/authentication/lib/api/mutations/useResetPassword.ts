import { useMutation } from "@tanstack/react-query";
import { resetNewPasswordAction } from "../../actions/auth.action";
import { IResetNewPasswordRequest } from "../../types/auth";

function useResetPassword() {
  return useMutation({
    mutationFn: async (values: IResetNewPasswordRequest) => {
      console.log("1. Mutation started");
      const result = await resetNewPasswordAction(values);
      console.log("4. Action result:", result);
      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("5. Mutation succeeded");

      return result;
    },
  });
}

export default useResetPassword;

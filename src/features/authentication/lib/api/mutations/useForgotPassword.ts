import { useMutation } from "@tanstack/react-query";
import { forgotPasswordAction } from "../../actions/auth.action";
import { IForgotPasswordRequest } from "../../types/auth";

function useForgotPassword() {
  return useMutation({
    mutationFn: async (values: IForgotPasswordRequest) => {
      console.log("Before action");
      const result = await forgotPasswordAction(values);
      console.log("After action", result);
      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("return resss");
      return result;
    },
  });
}

export default useForgotPassword;

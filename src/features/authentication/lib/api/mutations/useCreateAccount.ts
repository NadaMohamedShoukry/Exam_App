import { useMutation } from "@tanstack/react-query";
import { createAccountAction } from "../../actions/auth.action";
import { CreateAccountFormValues } from "../../schemas/auth.schema";

function useCreateAccount() {
  return useMutation({
    mutationFn: async (values: CreateAccountFormValues) => {
      console.log("Before action");
      const result = await createAccountAction(values);
      console.log("After action", result);
      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("return resss");
      return result;
    },
  });
}

export default useCreateAccount;

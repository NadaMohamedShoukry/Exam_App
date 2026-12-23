import { useMutation } from "@tanstack/react-query";
import { IChangePasswordRequest } from "../../types/account";
import { changePasswordAction } from "../../actions/account.action";

function useChangePassword() {
  return useMutation({
    mutationFn: async (passwords: IChangePasswordRequest) => {
      console.log("Before action");
      const result = await changePasswordAction(passwords);
      console.log("After action", result);
      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("return resss");
      return result;
    },
  });
}

export default useChangePassword;

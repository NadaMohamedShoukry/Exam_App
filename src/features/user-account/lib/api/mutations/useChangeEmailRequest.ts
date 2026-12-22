import { useMutation } from "@tanstack/react-query";
import { changeEmailRequestAction } from "../../actions/account.action";
import { IChangeEmailRequest } from "../../types/account";

function useChangeEmailRequest() {
  return useMutation({
    mutationFn: async (values: IChangeEmailRequest) => {
      console.log("Before action");
      const result = await changeEmailRequestAction(values);
      console.log("After action", result);
      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("return resss");
      return result;
    },
  });
}

export default useChangeEmailRequest;

import { useMutation } from "@tanstack/react-query";
import { RegisterFormValues } from "../../schemas/auth.schema";
import { registerAction } from "../../actions/auth.action";

function useRegister() {
  return useMutation({
    mutationFn: async (values: RegisterFormValues) => {
      console.log("valus", values);
      const result = await registerAction(values);

      if (!result.success) {
        throw new Error(result.message);
      }
      console.log("result", result);
      return result;
    },
  });
}

export default useRegister;

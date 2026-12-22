import { useQuery } from "@tanstack/react-query";
import { fetchAccount } from "../account.query";

function useAccount() {
  return useQuery({
    queryKey: ["user-account"],
    queryFn: fetchAccount,
  });
}

export default useAccount;

import { useQuery } from "@tanstack/react-query";
import { IGetAdminUsersParams } from "../../types/users";
import { fetchUsers } from "../users.query";

function useUsers(params: IGetAdminUsersParams) {
  return useQuery({
    queryKey: ["users", params],
    queryFn: () => fetchUsers(params),
  });
}
export default useUsers;

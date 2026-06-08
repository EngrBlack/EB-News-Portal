import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../lib/apiAuth";

export function useUser() {
  const { data, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    retry: false,
  });

  const isAdmin = data?.user?.role === "admin";

  return { user: data?.user, isLoading, isAdmin };
}

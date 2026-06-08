import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout as logoutApi } from "../../lib/apiAuth";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending: isLoading } = useMutation({
    mutationKey: ["user"],
    mutationFn: logoutApi,
    onSuccess: () => {
      toast.success("Succesfully logged out.");
      queryClient.removeQueries();
      navigate("/login", { replace: true });
    },

    onError: (err) => {
      toast.error(err || "Something went wrong. Please try again.");
    },
  });

  return { logout, isLoading };
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../lib/apiAuth";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutateAsync: login, isPending: isLoading } = useMutation({
    mutationFn: loginApi,

    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data.user);

      toast.success("Welcome back!");

      navigate("/dashboard", { replace: true });

      queryClient.invalidateQueries(["user"]);
    },

    onError: (err) => {
      toast.error(err || "The provided email or password is incorrect");
    },
  });

  return { login, isLoading };
}

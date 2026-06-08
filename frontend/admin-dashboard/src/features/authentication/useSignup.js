import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup as signupApi } from "../../lib/apiAuth";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export function useSignup() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { isPending: isLoading, mutateAsync: signup } = useMutation({
    mutationFn: signupApi,
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data.user);
      toast.success(
        "Account successfully created! Please verify the new account from the user's email address.",
      );
      navigate("/dashboard", { replace: true });
    },

    onError: (err) => toast.error(err || "Something went wrong, Try again."),
  });

  return { isLoading, signup };
}

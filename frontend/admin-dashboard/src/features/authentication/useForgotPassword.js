import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { forgotPassword as forgotPasswordApi } from "../../lib/apiAuth";

export function useForgotPassword() {
  const { isPending: isLoading, mutateAsync: forgotPassword } = useMutation({
    mutationKey: ["user"],
    mutationFn: forgotPasswordApi,
    onSuccess: () => {
      toast.success(
        `Check your email. We've sent a password reset link to your email address!`,
      );
    },

    onError: (err) => {
      toast.error(err || "Cound not send Reset-token");
    },
  });

  return { forgotPassword, isLoading };
}

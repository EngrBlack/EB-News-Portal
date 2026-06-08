import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateCurrentUserPassword } from "../../lib/apiAuth";

export function useUpdatePassword() {
  const queryClient = useQueryClient();

  const { mutateAsync: updatePassword, isPending: isUpdating } = useMutation({
    mutationKey: ["user"],
    mutationFn: updateCurrentUserPassword,
    onSuccess: ({ user }) => {
      toast.success("Your Password was updated successfully ");
      queryClient.setQueriesData(["user"], user);
      queryClient.invalidateQueries({
        queryKey: ["user"],
      });
    },

    onError: (err) => {
      toast.error(err || "Something went wrong. Please try again.");
    },
  });

  return { updatePassword, isUpdating };
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteUser as deleteUserApi } from "../../lib/apiUsers";

export function useDeleteUser() {
  const queryClient = useQueryClient();

  const { isPending: isDeleting, mutateAsync: deleteUser } = useMutation({
    mutationKey: ["users"],
    mutationFn: deleteUserApi,

    onSuccess: () => {
      toast.success("user was permanently deleted successfully.");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isDeleting, deleteUser };
}

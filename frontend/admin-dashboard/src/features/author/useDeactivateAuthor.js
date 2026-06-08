import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deactivateAuthor as deactivateAuthorApi } from "../../lib/apiAuthors";

export function useDeactivateAuthor() {
  const queryClient = useQueryClient();

  const { isPending: isDeleting, mutateAsync: deactivateAuthor } = useMutation({
    mutationKey: ["authors"],
    mutationFn: deactivateAuthorApi,
    onSuccess: () => {
      toast.success("This Author was successfully deactivated.");
      queryClient.invalidateQueries({
        queryKey: ["authors"],
      });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isDeleting, deactivateAuthor };
}

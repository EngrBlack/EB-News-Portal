import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { restoreAuthor as restoreAuthorApi } from "../../lib/apiAuthors";

export function useRestoreAuthor() {
  const queryClient = useQueryClient();

  const { isPending, mutateAsync: restoreAuthor } = useMutation({
    mutationKey: ["authors"],
    mutationFn: restoreAuthorApi,
    onSuccess: () => {
      toast.success("This Author was successfully Activated.");
      queryClient.invalidateQueries({
        queryKey: ["authors"],
      });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isPending, restoreAuthor };
}

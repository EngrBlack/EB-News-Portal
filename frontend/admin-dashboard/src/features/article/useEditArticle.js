import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateArticle } from "../../lib/apiArticles";
import { toast } from "sonner";

export function useEditArticle() {
  const queryClient = useQueryClient();

  const { isPending: isEditing, mutateAsync: editArticle } = useMutation({
    mutationKey: ["categories"],
    mutationFn: ({ id, data }) => updateArticle(id, data),
    onSuccess: () => {
      toast.success("Article was updated successfully.");
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isEditing, editArticle };
}

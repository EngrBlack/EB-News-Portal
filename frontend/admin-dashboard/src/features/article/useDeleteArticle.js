import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteArticle as deleteArticleApi } from "../../lib/apiArticles";

export function useDeleteArticle() {
  const queryClient = useQueryClient();

  const { isPending: isDeleting, mutateAsync: deleteArticle } = useMutation({
    mutationKey: ["articles"],
    mutationFn: deleteArticleApi,

    onSuccess: () => {
      toast.success("Article was deleted successfully.");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isDeleting, deleteArticle };
}

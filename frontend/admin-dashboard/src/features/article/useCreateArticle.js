import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createArticle as createArticleApi } from "../../lib/apiArticles";

export function useCreateArticle() {
  const queryClient = useQueryClient();

  const { isPending: isCreating, mutateAsync: createArticle } = useMutation({
    mutationKey: ["categories"],
    mutationFn: createArticleApi,
    onSuccess: () => {
      toast.success("New Article was successfully created.");
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isCreating, createArticle };
}

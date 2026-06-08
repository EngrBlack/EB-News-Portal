import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteCategory as deleteCategoryApi } from "../../lib/apiCategories";

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  const { isPending: isDeleting, mutateAsync: deleteCategory } = useMutation({
    mutationKey: ["categories"],
    mutationFn: deleteCategoryApi,
    onSuccess: () => {
      toast.success("Category was successfully deleted.");
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isDeleting, deleteCategory };
}

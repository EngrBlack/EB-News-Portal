import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCategory } from "../../lib/apiCategories";
import { toast } from "sonner";

export function useEditCategory() {
  const queryClient = useQueryClient();

  const { isPending: isEditing, mutateAsync: editCategory } = useMutation({
    mutationKey: ["categories"],
    mutationFn: ({ id, data }) => updateCategory(id, data),
    onSuccess: () => {
      toast.success("Category was Edited successfully.");
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isEditing, editCategory };
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCategory as createCategoryApi } from "../../lib/apiCategories";
import { toast } from "sonner";

export function useCreateCategory() {
  const queryClient = useQueryClient();

  const { isPending: isCreating, mutateAsync: createCategory } = useMutation({
    mutationKey: ["categories"],
    mutationFn: createCategoryApi,
    onSuccess: () => {
      toast.success("New Category was successfully created.");
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (err) => {
      toast.error(err || "An error occurred. Please try again.");
    },
  });

  return { isCreating, createCategory };
}

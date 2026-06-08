import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateUser as updateUserApi } from "../../lib/apiUsers";
import { toast } from "sonner";

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { mutateAsync: updateUser, isPending } = useMutation({
    mutationKey: ["users"],
    mutationFn: ({ id, data }) => updateUserApi(id, data),
    onSuccess: () => {
      toast.success("User was updated successfully.");
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },

    onError: (err) => {
      toast.error(err || "something went wrong. Please try again.");
    },
  });

  return { isPending, updateUser };
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateCurrentUserData } from "../../lib/apiAuth";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  const { mutateAsync: updateProfile, isPending: isUpdating } = useMutation({
    mutationKey: ["user"],
    mutationFn: updateCurrentUserData,
    onSuccess: ({ user }) => {
      toast.success("Your data was updated successfully ");
      queryClient.setQueriesData(["user"], user);
      queryClient.invalidateQueries({
        queryKey: ["user"],
      });
    },

    onError: (err) => {
      toast.error(err || "Something went wrong. Please try again.");
    },
  });

  return { updateProfile, isUpdating };
}

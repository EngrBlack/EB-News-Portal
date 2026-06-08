import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ClipLoader } from "react-spinners";
import z from "zod";
import { useUpdateUser } from "./useUpdateUser";

const updateSchema = z.object({
  role: z.enum(["admin", "author", "user"]),
  status: z.enum(["active", "inactive"]),
});

function UpdateForm({ user, closeModal }) {
  const { updateUser, isPending } = useUpdateUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(updateSchema),
    defaultValues: {
      role: user?.role || "user",
      status: user?.status || "active",
    },
  });

  async function onSubmit(data) {
    await updateUser({ id: user._id, data });
    closeModal();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="label mb-2 block">Role</label>

        <select className="select-field w-full" {...register("role")}>
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="author">Author</option>
          <option value="user">User</option>
        </select>
        {errors?.role && (
          <p className="text-sm text-destructive mt-1">
            {errors?.role?.message}
          </p>
        )}
      </div>
      <div>
        <label className="label mb-2 block">Status</label>

        <select
          className="select-field w-full"
          {...register("status")}
          disabled={true}
        >
          <option value="">Select Status</option>
          <option value="active">Active</option>
          <option value="inactive">In-active</option>
        </select>
        {errors?.status && (
          <p className="text-sm text-destructive mt-1">
            {errors?.status?.message}
          </p>
        )}
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <button type="button" onClick={closeModal} className="btn-secondary">
          Cancel
        </button>

        <button type="submit" disabled={isPending} className="btn-primary">
          {isPending ? (
            <span className="flex items-center gap-2">
              <ClipLoader color="white" size={18} />
              <span>Updating...</span>
            </span>
          ) : (
            "Update"
          )}
        </button>
      </div>
    </form>
  );
}

export default UpdateForm;

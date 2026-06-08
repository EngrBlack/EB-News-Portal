import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiLock } from "react-icons/fi";
import Input from "../../components/ui/Input";
import { passwordSchema } from "../../services/validators";
import { useUpdatePassword } from "./useUpdatePassword";

function UpdateUserPassword() {
  const { updatePassword, isUpdating } = useUpdatePassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = async (data) => {
    await updatePassword(data);
    reset();
  };

  return (
    <div className="card p-6">
      <h3 className="font-semibold text-lg mb-4">Change Password</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          icon={<FiLock className="text-muted-foreground" size={18} />}
          label="Current Password"
          placeholder="Enter current password"
          name="passwordCurrent"
          type="password"
          register={register}
          error={errors.passwordCurrent}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            icon={<FiLock className="text-muted-foreground" size={18} />}
            label="New Password"
            placeholder="Enter new password"
            name="password"
            type="password"
            register={register}
            error={errors.password}
          />
          <Input
            icon={<FiLock className="text-muted-foreground" size={18} />}
            label="Confirm New Password"
            placeholder="Confirm New Password"
            name="passwordConfirm"
            type="password"
            register={register}
            error={errors.passwordConfirm}
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isUpdating}
            className={`btn-primary ${isUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <FiLock size={16} />
            <span>{isUpdating ? "Updating..." : "Update Password"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateUserPassword;

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiArrowLeft, FiCheck, FiLock } from "react-icons/fi";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { toast } from "sonner";
import ThemeToggleButton from "../components/ui/ThemeToggleButton";
import { useAuth } from "../context/AuthContext";
import { resetPasswordSchema } from "../services/validators";
import AuthHeading from "../components/AuthHeading";
import Input from "../components/ui/Input";
import ActionButton from "../components/ui/ActionButton";

function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { resetPassword } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isReset, setIsReset] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data) => {
    if (!token) {
      toast.error("Invalid reset token");
      return;
    }

    setIsLoading(true);
    const result = resetPassword(token, data.password);
    setIsLoading(false);

    if (result.success) {
      setIsReset(true);
      toast.success("Password reset successfully!");
    } else {
      toast.error(result.error);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="card p-8 max-w-md w-full text-center">
          <h2 className="text-xl font-semibold mb-4">Invalid Reset Link</h2>
          <p className="text-muted-foreground mb-6">
            This password reset link is invalid or has expired.
          </p>
          <Link to="/forgot-password" className="btn-primary">
            Request New Link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <ThemeToggleButton />

      <div className="w-full max-w-md">
        <AuthHeading text="Create a new password" />

        <div className="card p-8">
          {!isReset ? (
            <>
              <p className="text-muted-foreground mb-6 text-center">
                Enter your new password below.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                  label="Confirm Password"
                  placeholder="Confirm new password"
                  name="passwordConfirm"
                  type="password"
                  register={register}
                  error={errors.passwordConfirm}
                />

                <ActionButton
                  icon={<ClipLoader color="white" size={20} />}
                  text="Reset Password"
                  isLoading={isLoading}
                />
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheck className="text-success" size={32} />
              </div>
              <h2 className="text-xl font-semibold mb-2">Password Reset!</h2>
              <p className="text-muted-foreground mb-6">
                Your password has been successfully reset.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="btn-primary w-full"
              >
                Sign In
              </button>
            </div>
          )}

          {!isReset && (
            <div className="mt-6 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <FiArrowLeft size={16} />
                Back to login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default ResetPassword;

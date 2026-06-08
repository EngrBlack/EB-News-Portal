import { FiArrowLeft } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import AuthHeading from "../components/AuthHeading";
import ThemeToggleButton from "../components/ui/ThemeToggleButton";
import ForgotPasswordForm from "../features/Authentication/ForgotPasswordForm";

function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <ThemeToggleButton />

      <div className="w-full max-w-md">
        <AuthHeading text="Reset your password" />
        <div className="card p-8">
          <>
            <p className="text-muted-foreground mb-6 text-center">
              Enter your email address and we'll send you a link to reset your
              password.
            </p>
            <ForgotPasswordForm />
          </>

          <div className="mt-6 text-center">
            <NavLink
              to="/login"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <FiArrowLeft size={16} />
              Back to login
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ForgotPassword;

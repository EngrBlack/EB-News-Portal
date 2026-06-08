import { Navigate, NavLink } from "react-router-dom";
import AuthHeading from "../components/AuthHeading";
import ThemeToggleButton from "../components/ui/ThemeToggleButton";
import SignupForm from "../features/Authentication/SignupForm";
import { useUser } from "../features/authentication/useUser";

function Signup() {
  const { user } = useUser();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <ThemeToggleButton />

      <div className="w-full max-w-md">
        <AuthHeading text="Create your account" />

        <div className="card p-8">
          <SignupForm />

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?
              <NavLink
                to="/login"
                className="text-primary hover:underline font-medium"
              >
                Sign in
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Signup;

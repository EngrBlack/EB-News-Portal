import { Navigate, NavLink } from "react-router-dom";

import AuthHeading from "../components/AuthHeading";
import ThemeToggleButton from "../components/ui/ThemeToggleButton";
import LoginForm from "../features/Authentication/LoginForm";
import { useUser } from "../features/authentication/useUser";

function Login() {
  const { user } = useUser();
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <ThemeToggleButton />

      <div className="w-full max-w-md">
        <AuthHeading text="Sign in to your account" />

        <div className="card p-8">
          <LoginForm />

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <NavLink
                to="/signup"
                className="text-primary hover:underline font-medium"
              >
                Sign up
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;

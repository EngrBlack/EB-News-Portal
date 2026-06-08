import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiLock, FiMail } from "react-icons/fi";
import { ClipLoader } from "react-spinners";
import { useLogin } from "./useLogin";
import { loginSchema } from "../../services/validators";
import { NavLink } from "react-router-dom";
import Input from "../../components/ui/Input";
import ActionButton from "../../components/ui/ActionButton";
import GoogleSigninButton from "./GoogleSigninButton";
import GithubSigninButton from "./GithubSigninButton";

function LoginForm() {
  const { isLoading, login } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "gabrieluchenna@gmail.com",
      password: "Test-12345",
    },
  });

  const onSubmit = async (data) => {
    await login(data);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          icon={<FiMail className="text-muted-foreground" size={18} />}
          label="Email"
          name="email"
          type="email"
          register={register}
          error={errors.email}
        />
        <Input
          icon={<FiLock className="text-muted-foreground" size={18} />}
          label="Password"
          name="password"
          type="password"
          register={register}
          error={errors.password}
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded border-input" />
            <span className="text-sm text-muted-foreground">Remember me</span>
          </label>
          <NavLink
            to="/forgot-password"
            className="text-sm text-primary hover:underline"
          >
            Forgot password?
          </NavLink>
        </div>

        <ActionButton
          icon={<ClipLoader color="white" size={20} />}
          isLoading={isLoading}
          text="Sign In"
        />
      </form>

      <GoogleSigninButton />
      <GithubSigninButton />
    </>
  );
}

export default LoginForm;

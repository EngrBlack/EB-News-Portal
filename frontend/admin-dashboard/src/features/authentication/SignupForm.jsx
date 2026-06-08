import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiLock, FiMail, FiUser } from "react-icons/fi";
import { ClipLoader } from "react-spinners";
import ActionButton from "../../components/ui/ActionButton";
import Input from "../../components/ui/Input";
import { useSignup } from "./useSignup";
import { signupSchema } from "../../services/validators";

function SignupForm() {
  const { isLoading, signup } = useSignup();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data) => {
    await signup(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        icon={<FiUser className=" text-muted-foreground" size={18} />}
        label="Full Name"
        placeholder="Enter your full name"
        name="name"
        register={register}
        error={errors.name}
      />
      <Input
        icon={<FiMail className="text-muted-foreground" size={18} />}
        label="Email"
        placeholder="Enter your email"
        name="email"
        type="email"
        register={register}
        error={errors.email}
      />
      <Input
        icon={<FiLock className="text-muted-foreground" size={18} />}
        label="Password"
        placeholder="Create a password"
        name="password"
        type="password"
        register={register}
        error={errors.password}
      />
      <Input
        icon={<FiLock className="text-muted-foreground" size={18} />}
        label="Confirm Password"
        placeholder="Confirm your password"
        name="passwordConfirm"
        type="password"
        register={register}
        error={errors.passwordConfirm}
      />

      <ActionButton
        text="Create Account"
        isLoading={isLoading}
        icon={<ClipLoader color="white" size={20} />}
      />
    </form>
  );
}

export default SignupForm;

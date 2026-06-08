import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiMail } from "react-icons/fi";
import { ClipLoader } from "react-spinners";
import ActionButton from "../../components/ui/ActionButton";
import Input from "../../components/ui/Input";
import { useForgotPassword } from "./useForgotPassword";
import { forgotPasswordSchema } from "../../services/validators";

function ForgotPasswordForm() {
  const { isLoading, forgotPassword } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data) => {
    await forgotPassword(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        icon={<FiMail className="text-muted-foreground" size={18} />}
        label="Email"
        placeholder="Enter your email"
        name="email"
        type="email"
        register={register}
        error={errors.email}
      />

      <ActionButton
        isLoading={isLoading}
        text="Send Reset Link"
        icon={<ClipLoader color="white" size={20} />}
      />
    </form>
  );
}

export default ForgotPasswordForm;

import { useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

function Input({
  icon,
  label,
  type = "text",
  className = "",
  placeholder,
  name,
  register,
  error,
  ...rest // for normal input props (onChange, value, etc.)
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div>
      {label && <label className="label mb-2 block">{label}</label>}

      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            {icon}
          </span>
        )}

        <input
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          className={`input-field ${icon ? "pl-10 pr-10" : ""} ${className}`}
          {...(register ? register(name) : {})} // RHF support
          {...rest} // normal input support
        />

        {/* Password toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <LuEyeOff /> : <LuEye />}
          </button>
        )}
      </div>

      {/* Dynamic error */}
      {error && (
        <p className="text-sm text-destructive mt-1">{error.message}</p>
      )}
    </div>
  );
}

export default Input;

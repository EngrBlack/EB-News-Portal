function Textarea({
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
  return (
    <div>
      {label && <label className="label mb-2 block">{label}</label>}

      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-5 -translate-y-1/2">{icon}</span>
        )}

        <textarea
          type={type}
          placeholder={placeholder}
          rows={3}
          className={`textarea-field ${icon ? "pl-10 pr-10" : ""}  ${className}`}
          {...(register ? register(name) : {})} // RHF support
          {...rest} // normal input support
        />
      </div>

      {/* Dynamic error */}
      {error && (
        <p className="text-sm text-destructive mt-1">{error.message}</p>
      )}
    </div>
  );
}

export default Textarea;

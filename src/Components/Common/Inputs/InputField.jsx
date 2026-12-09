export default function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  readOnly = false,
  disabled = false,
  className = "",
}) {
  return (
    <div className={`relative ${className}`}>
      <input
        type={type}
        value={value || ""}
        readOnly={readOnly}
        disabled={disabled}
        placeholder={placeholder || label}
        onChange={(e) => onChange?.(e.target.value)}
        className="peer w-full rounded-xl border border-white/10 bg-white/5 px-4 pb-3 pt-6 text-white outline-none transition placeholder:text-transparent focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
      />

      {label && (
        <label className="absolute left-4 top-2 text-xs text-gray-400">
          {label}
        </label>
      )}
    </div>
  );
}
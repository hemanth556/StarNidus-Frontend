export default function IconInput({
  icon,
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
  disabled = false,
  className = "",
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 pb-3 pt-6 text-white transition focus-within:border-indigo-500">
        {icon && <span className="text-gray-400">{icon}</span>}

        <input
          type={type}
          value={value || ""}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder || label}
          disabled={disabled}
          className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-transparent disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      {label && (
        <label className="absolute left-4 top-2 text-xs text-gray-400">
          {label}
        </label>
      )}
    </div>
  );
}
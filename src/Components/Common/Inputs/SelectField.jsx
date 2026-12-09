export default function SelectField({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select",
  disabled = false,
  className = "",
}) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-4 pb-3 pt-6 text-white outline-none transition focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="" disabled className="bg-gray-950 text-gray-400">
          {placeholder}
        </option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-gray-950 text-white">
            {opt.label}
          </option>
        ))}
      </select>

      {label && (
        <label className="absolute left-4 top-2 text-xs text-gray-400">
          {label}
        </label>
      )}
    </div>
  );
}
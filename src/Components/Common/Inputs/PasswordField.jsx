import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";

export default function PasswordField({
  label,
  value,
  onChange,
  visible,
  onToggle,
  className = "",
}) {
  return (
    <div className={`relative ${className}`}>
      <input
        type={visible ? "text" : "password"}
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={label}
        className="peer w-full rounded-xl border border-white/10 bg-white/5 px-4 pb-3 pt-6 pr-12 text-white outline-none transition placeholder:text-transparent focus:border-indigo-500"
      />

      <label className="absolute left-4 top-2 text-xs text-gray-400">
        {label}
      </label>

      <button
        type="button"
        onClick={onToggle}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-white"
        aria-label={`Toggle ${label} visibility`}
      >
        {visible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
      </button>
    </div>
  );
}
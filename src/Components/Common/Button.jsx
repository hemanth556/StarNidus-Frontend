import React from "react";

const Button = ({
  children,
  variant = "default",
  loading = false,
  onClick,
  className = "",
}) => {
  const base =
    "btn btn-outline bg-transparent rounded-xl transition-all duration-200 active:scale-95";

  const variants = {
    default:
      "border-white/20 text-white/70 hover:border-white/40 hover:text-white",

    primary:
      "border-info/40 text-info hover:border-info hover:text-info",

    accent:
      "border-accent/40 text-accent hover:border-accent hover:text-accent",

    success:
      "border-success/40 text-success hover:border-success hover:text-success",

    warning:
      "border-warning/40 text-warning hover:border-warning hover:text-warning",

    error:
      "border-error/40 text-error hover:border-error hover:text-error",
  };

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`${base} ${variants[variant]} ${
        loading ? "opacity-60 cursor-not-allowed" : "hover:-translate-y-[1px]"
      } ${className}`}
    >
      {loading && (
        <span className="loading loading-spinner loading-sm"></span>
      )}
      {children}
    </button>
  );
};

export default Button;
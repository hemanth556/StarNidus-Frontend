import React from "react";

const Button = ({
  children,
  variant = "default",
  loading = false,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  ...props
}) => {
  const base =
    "btn btn-outline bg-transparent rounded-xl transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:scale-100";

  const variants = {
    default:
      "border-white/20 text-white/70 bg-indigo-500 hover:border-white/40 hover:text-white disabled:hover:border-white/20 disabled:hover:text-white/70 disabled:hover:bg-indigo-500",

    primary:
      "border-info/40 text-info hover:border-info hover:text-white disabled:hover:border-info/40 disabled:hover:text-info",

    accent:
      "border-accent/40 text-accent hover:border-accent hover:text-accent disabled:hover:border-accent/40 disabled:hover:text-accent",

    success:
      "border-success/40 text-success hover:border-success hover:text-success disabled:hover:border-success/40 disabled:hover:text-success",

    warning:
      "border-warning/40 text-warning hover:border-warning hover:text-warning disabled:hover:border-warning/40 disabled:hover:text-warning",

    error:
      "border-error/40 text-error hover:border-error hover:text-error disabled:hover:border-error/40 disabled:hover:text-error",
  };

  const isDisabled = loading || disabled;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="flex items-center justify-center gap-2">
        {loading ? (
          <>
            <span className="loading loading-spinner loading-sm"></span>
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </span>
    </button>
  );
};

export default Button;
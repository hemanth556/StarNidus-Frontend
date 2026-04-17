import React from "react";
import Button from "./Button";
import { WarningOutlined } from "@ant-design/icons";

const ErrorState = ({
  message = "Something went wrong",
  onRetry=()=>{alert("Default")},
}) => {
  return (
<div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-base-100 text-white">
      
      <div className="flex flex-col items-center gap-6 text-center">
        
        {/* Subtle icon */}
        <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center">
          <WarningOutlined className="text-error text-3xl" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold tracking-wide">
          DevTinder
        </h2>

        {/* Message */}
        <p className="text-gray-400 max-w-sm text-sm">
          {message}
        </p>

        {/* Retry button */}
        {onRetry && (
          <Button
            onClick={onRetry}
            variant="warning"
          >
            Try Again
          </Button>
        )}

      </div>

    </div>
  );
};

export default ErrorState;
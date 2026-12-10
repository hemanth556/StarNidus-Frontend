import React from "react";
import { motion as Motion } from "framer-motion";
import { WarningOutlined } from "@ant-design/icons";
import Button from "./Button";

const ErrorState = ({
  title = "Something went wrong",
  message = "We couldn't load this right now. Please try again.",
  actionText = "Try Again",
  height="min-h-[calc(100vh-64px)]",
  onRetry,
}) => {
  return (
    <div className={`relative flex ${height} items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black px-6 text-white group-data-[continuous-background=true]/section:bg-none`}>
      <div className="absolute left-1/2 top-1/3 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl" />

      <div className="relative z-10 text-center">
        <Motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-md rounded-[28px] border border-white/10 bg-white/5 px-8 py-10 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
        >
          <div className="relative mx-auto mb-6 h-20 w-20">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-red-500/30 via-rose-500/30 to-orange-400/30 blur-md" />
            <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <WarningOutlined className="text-3xl text-red-400" />
            </div>
          </div>

          <Motion.h2
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-2xl font-semibold tracking-wide"
          >
            {title}
          </Motion.h2>

          <Motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-400"
          >
            {message}
          </Motion.p>

          {onRetry && (
            <Motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-7"
            >
              <Button
                onClick={onRetry}
                variant="warning"
                className="px-6 py-2.5 shadow-lg shadow-orange-500/10"
              >
                {actionText}
              </Button>
            </Motion.div>
          )}
        </Motion.div>
      </div>
    </div>
  );
};

export default ErrorState;

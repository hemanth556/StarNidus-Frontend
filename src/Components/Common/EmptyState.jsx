import React from "react";
import { InboxOutlined } from "@ant-design/icons";
import { motion as Motion } from "framer-motion";
import Button from "./Button";

const EmptyState = ({
  title = "Nothing here",
  message = "There’s no data to show right now.",
  actionText,
  onAction,
}) => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white relative overflow-hidden group-data-[continuous-background=true]/section:bg-none">

      {/* 🔥 subtle radial glow background */}
      <div className="absolute w-[400px] h-[400px] bg-purple-500/10 blur-3xl rounded-full top-1/3 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 text-center space-y-8 px-6">

        {/* ✨ Icon with animated glow ring */}
        <Motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative w-20 h-20 mx-auto"
        >
          {/* gradient ring */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-sky-400/30 blur-md" />

          {/* glass card */}
          <div className="relative w-full h-full rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
            <InboxOutlined className="text-3xl text-white/50" />
          </div>
        </Motion.div>

        {/* 🧠 Title */}
        <Motion.h2
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-2xl font-semibold tracking-wide"
        >
          {title}
        </Motion.h2>

        {/* 💬 Message */}
        <Motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 max-w-sm mx-auto text-sm leading-relaxed"
        >
          {message}
        </Motion.p>

        {/* 🎯 Action */}
        {actionText && (
          <Motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="primary"
              className="px-6 py-2.5 text-sm font-medium shadow-lg shadow-indigo-500/20"
              onClick={onAction}
            >
              {actionText}
            </Button>
          </Motion.div>
        )}

      </div>
    </div>
  );
};

export default EmptyState;

import React from "react";
import { motion as Motion } from "framer-motion";
import Button from "./Button";

const ConfirmModal = ({
  isOpen,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* 🔥 Backdrop */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onCancel}
      />

      {/* 🔥 Modal */}
      <Motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-6"
      >

        {/* ✨ Top accent line */}

        {/* 🔹 Title */}
        <h2 className="text-lg font-semibold text-white tracking-wide">
          {title}
        </h2>

        {/* 🔹 Message */}
        <p className="text-sm text-gray-400 mt-3 leading-relaxed">
          {message}
        </p>

        {/* 🔹 Actions */}
        <div className="mt-6 flex flex-wrap justify-end gap-2 sm:gap-3">

          <Button
            variant="default"
            onClick={onCancel}
            className="px-4"
          >
            {cancelText}
          </Button>

          <Button
            variant="error"
            onClick={onConfirm}
            loading={loading}
            className="px-5 shadow-lg shadow-red-500/10"
          >
            {confirmText}
          </Button>

        </div>

      </Motion.div>
    </div>
  );
};

export default ConfirmModal;

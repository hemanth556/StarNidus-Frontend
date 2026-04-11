import React from "react";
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

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      ></div>

      {/* Modal */}
      <div className="relative z-10 w-[90%] max-w-md rounded-2xl bg-base-200 border border-white/10 p-6 shadow-xl">

        {/* Title */}
        <h2 className="text-lg font-semibold text-white">
          {title}
        </h2>

        {/* Message */}
        <p className="text-sm text-gray-400 mt-2">
          {message}
        </p>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">

          <Button variant="default" onClick={onCancel}>
            {cancelText}
          </Button>

          <Button
            variant="error"
            onClick={onConfirm}
            loading={loading}
          >
            {confirmText}
          </Button>

        </div>

      </div>
    </div>
  );
};

export default ConfirmModal;
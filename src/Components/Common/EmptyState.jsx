import React from "react";
import { InboxOutlined } from "@ant-design/icons";
import Button from "./Button";

const EmptyState = ({
  title = "Nothing here",
  message = "There’s no data to show right now.",
  actionText,
  onAction,
}) => {
  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-base-100 text-white">

      <div className="text-center space-y-6 px-6">

        {/* Icon container (important for premium look) */}
        <div className="w-16 h-16 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          <InboxOutlined className="text-2xl text-white/40" size={10} />
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold tracking-wide">
          {title}
        </h2>

        {/* Message */}
        <p className="text-gray-400 max-w-sm mx-auto text-sm">
          {message}
        </p>

        {/* Action */}
        {actionText && (
          <Button variant="primary" onClick={onAction}>
            {actionText}
          </Button>
        )}

      </div>

    </div>
  );
};

export default EmptyState;
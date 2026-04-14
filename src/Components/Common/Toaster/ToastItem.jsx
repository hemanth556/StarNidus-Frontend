import { motion } from "framer-motion";
import {
    CheckCircleOutlined,
    CloseCircleOutlined,
    InfoCircleOutlined,
    LoadingOutlined,
} from "@ant-design/icons";

const ToastItem = ({ toast, removeToast, pauseTimer, resumeTimer }) => {
    const variants = {
        // success: "bg-green-500/20 border-green-400/30",
        // error: "bg-red-500/20 border-red-400/30",
        success: "bg-green-500/10 border-green-400/20",
        error: "bg-red-500/10 border-red-400/20",
        info: "bg-blue-500/20 border-blue-400/30",
        loading: "bg-yellow-500/20 border-yellow-400/30",
    };
    const icons = {
        success: <CheckCircleOutlined className="text-green-400 text-lg" />,
        error: <CloseCircleOutlined className="text-red-400 text-lg" />,
        info: <InfoCircleOutlined className="text-blue-400 text-lg" />,
        loading: <LoadingOutlined className="text-yellow-400 text-lg animate-spin" />,
    };
    const isMobile = window.innerWidth < 640; // Tailwind sm breakpoint
    return (
        <motion.div
            drag={isMobile ? "y" : "x"}
            dragConstraints={
                isMobile
                    ? { top: -200, bottom: 0 }
                    : { left: 0, right: 300 }
            }
            onDragEnd={(e, info) => {
                if (isMobile) {
                    if (info.offset.y < -80) removeToast(toast.id);
                } else {
                    if (info.offset.x > 120) removeToast(toast.id);
                }
            }}

            onMouseEnter={() => pauseTimer(toast.id)}
            onMouseLeave={() => resumeTimer(toast.id)}
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 200 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`
               w-fit min-w-[220px] max-w-[90vw] sm:max-w-[400px]
                backdrop-blur-xl border text-white
                px-4 py-3 sm:px-5 sm:py-3
                rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.4)]
                flex items-center gap-3
                ${variants[toast.type] || variants.info}
                `}
        >
            <div className="flex items-center justify-center gap-3">
                <span className="flex items-center justify-center">
                    {icons[toast.type]}
                </span>

                <span className="break-words text-sm sm:text-base">
                    {toast.message}
                </span>
            </div>

            {/* ✅ Action Button */}
            {toast.action && (
                <button
                    onClick={toast.action.onClick}
                    className="ml-4 text-sm underline"
                >
                    {toast.action.label}
                </button>
            )}

            {/* ❌ Close */}
            {/* <button className="hidden sm:block" onClick={() => removeToast(toast.id)}>✕</button> */}


        </motion.div>
    );
};

export default ToastItem;
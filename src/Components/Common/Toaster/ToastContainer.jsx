import { AnimatePresence } from "framer-motion";
import ToastItem from "./ToastItem";

const ToastContainer = ({ toasts, removeToast, pauseTimer, resumeTimer }) => {
    return (
        <div
            className="
            fixed z-50 flex flex-col gap-3
            sm:top-5 sm:right-5
            max-sm:top-4 max-sm:left-1/2 max-sm:-translate-x-1/2
            max-sm:w-auto max-sm:px-2"
        >
            <AnimatePresence>
                {toasts.map((toast) => (
                    <ToastItem
                        key={toast.id}
                        toast={toast}
                        removeToast={removeToast}
                        pauseTimer={pauseTimer}
                        resumeTimer={resumeTimer}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default ToastContainer;
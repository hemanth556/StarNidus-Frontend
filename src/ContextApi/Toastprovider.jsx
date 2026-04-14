import { createContext, useContext, useRef, useState } from "react";
import ToastContainer from "../Components/Common/Toaster/ToastContainer";


const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});
  const MAX_TOASTS = 4;

  // ✅ REMOVE
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    clearTimeout(timers.current[id]);
    delete timers.current[id];
  };

  // ✅ UPDATE (VERY IMPORTANT for promise toast)
  const updateToast = (id, updatedData) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  // ✅ TIMER CONTROL
  const startTimer = (id, duration) => {
    timers.current[id] = setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const pauseTimer = (id) => {
    clearTimeout(timers.current[id]);
  };

  const resumeTimer = (id, duration = 1000) => {
    startTimer(id, duration);
  };

  // ✅ ADD TOAST
  const addToast = (toast) => {
    const id = Date.now();

    const newToast = {
      id,
      type: "info",
      duration: 3000,
      ...toast,
    };

    setToasts((prev) => {
      const updated = [...prev, newToast];
      return updated.slice(-MAX_TOASTS);
    });

    startTimer(id, newToast.duration);

    return id; // 🔥 needed for promise toast
  };

  // ✅ PROMISE TOAST
  const toastPromise = async (promise, messages) => {
    const id = addToast({
      type: "loading",
      message: messages.loading,
      duration: 10000, // longer for loading
    });

    try {
      const result = await promise;

      updateToast(id, {
        type: "success",
        message: messages.success,
      });

      return result;
    } catch (err) {
      updateToast(id, {
        type: "error",
        message: messages.error,
      });
    }
  };

  return (
    <ToastContext.Provider
      value={{
        addToast,
        removeToast,
        updateToast,
        toastPromise,
        pauseTimer,
        resumeTimer,
      }}
    >
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} pauseTimer={pauseTimer} resumeTimer={resumeTimer} />
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "success", duration = 3200) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => {
          const isError = toast.type === "error";
          const isInfo = toast.type === "info";
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto animate-toast flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-sm font-medium ${
                isError
                  ? "bg-rose-600 text-white border-rose-500"
                  : isInfo
                  ? "bg-[#1A1523] text-white border-white/10"
                  : "bg-white text-[#1A1523] border-emerald-200"
              }`}
            >
              {isError ? (
                <AlertCircle className="w-5 h-5 shrink-0" />
              ) : isInfo ? (
                <Info className="w-5 h-5 shrink-0 text-[#FFB703]" />
              ) : (
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
              )}
              <span className="flex-1 leading-snug">{toast.message}</span>
              <button
                onClick={() => removeToast(toast.id)}
                className="opacity-60 hover:opacity-100 transition-opacity"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
};

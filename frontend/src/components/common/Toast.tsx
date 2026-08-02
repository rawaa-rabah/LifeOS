import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";
import "./Toast.css";

export interface ToastData {
  id: string;
  title: string;
  message: string;
}

interface ToastProps {
  toast: ToastData;
  onClose: (id: string) => void;
}

const Toast = ({ toast, onClose }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(toast.id), 6000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  return (
    <div className="toast">
      <div className="toast__icon">
        <AlertTriangle size={18} />
      </div>
      <div className="toast__content">
        <p className="toast__title">{toast.title}</p>
        <p className="toast__message">{toast.message}</p>
      </div>
      <button className="toast__close" onClick={() => onClose(toast.id)}>
        <X size={15} />
      </button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastData[];
  onClose: (id: string) => void;
}

export const ToastContainer = ({ toasts, onClose }: ToastContainerProps) => {
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={onClose} />
      ))}
    </div>
  );
};

export default Toast;
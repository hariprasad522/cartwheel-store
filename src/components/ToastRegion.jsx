import { useEffect, useState } from "react";
import Toast from "./Toast";

const ToastItem = ({ toast, onDismiss }) => {
  const [paused, setPaused] = useState(false);

  // Auto-dismiss after `duration`, unless the pointer or keyboard focus is on it.
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => onDismiss(toast.id), toast.duration);
    return () => clearTimeout(timer);
  }, [paused, toast.id, toast.duration, onDismiss]);

  return (
    <Toast
      icon={toast.icon}
      message={toast.message}
      action={toast.action}
      onDismiss={() => onDismiss(toast.id)}
      onAction={() => onDismiss(toast.id)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    />
  );
};

const ToastRegion = ({ toasts, onDismiss }) => (
  <div
    aria-live="polite"
    className="pointer-events-none fixed inset-x-4 top-4 z-[60] grid justify-items-end gap-2 sm:left-auto sm:w-96"
  >
    {toasts.map((t) => (
      <ToastItem key={t.id} toast={t} onDismiss={onDismiss} />
    ))}
  </div>
);

export default ToastRegion;
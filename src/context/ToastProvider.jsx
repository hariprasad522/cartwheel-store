import { useCallback, useState } from "react";
import { ToastContext } from "./toastContext";
import ToastRegion from "../components/ToastRegion";

let nextId = 1;

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback(
    (id) => setToasts((current) => current.filter((t) => t.id !== id)),
    []
  );

  // `key` lets a new toast REPLACE an older one about the same thing,
  // so clicking "Add to cart" five times shows one toast, not five.
  const show = useCallback(({ key, icon, message, action, duration = 6000 }) => {
    const id = nextId++;
    const groupKey = key ?? id;
    setToasts((current) =>
      [...current.filter((t) => t.key !== groupKey), { id, key: groupKey, icon, message, action, duration }].slice(-3)
    );
  }, []);

  return (
    <ToastContext.Provider value={{ show, dismiss }}>
      {children}
      <ToastRegion toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
};

export default ToastProvider;
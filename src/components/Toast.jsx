import { Link } from "react-router";

const Toast = ({ icon, message, action, onDismiss, onAction, ...rest }) => (
  <div
    className="pointer-events-auto flex items-center gap-2 rounded-xl bg-bar px-4 py-3.5 text-on-bar shadow-pop"
    {...rest}
  >
    {icon && (
      <span aria-hidden="true" className="text-marigold">
        {icon}
      </span>
    )}
    <span>{message}</span>

    {action && (
      <>
        <span aria-hidden="true">·</span>
        {action.to ? (
          <Link to={action.to} onClick={onAction} className="font-semibold underline">
            {action.label}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => {
              action.onClick?.();
              onAction?.();
            }}
            className="font-semibold underline"
          >
            {action.label}
          </button>
        )}
      </>
    )}

    <button
      type="button"
      onClick={onDismiss}
      aria-label="Dismiss notification"
      className="-mr-2 ml-1 grid size-9 place-items-center rounded-lg text-lg opacity-70 hover:opacity-100"
    >
      ×
    </button>
  </div>
);

export default Toast;
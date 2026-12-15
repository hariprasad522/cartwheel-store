import StateMessage from "./StateMessage";
import { useProducts } from "../lib/useProducts";

const ErrorState = ({ text = "We could not load products. Your cart is safe.", onRetry }) => {
  const { refetch } = useProducts();

  return (
    <StateMessage
      tone="error"
      title="⚠ Something went wrong"
      text={text}
      action={{ label: "Try again", onClick: onRetry ?? refetch }}
    />
  );
};

export default ErrorState;
import { Component } from "react";
import Container from "./Container";
import StateMessage from "./StateMessage";

class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error("A page crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <Container className="py-12">
        <StateMessage
          tone="error"
          title="⚠ Something went wrong"
          text="This page hit an unexpected problem. Your cart and wishlist are safe."
          action={{ label: "Reload page", onClick: () => window.location.reload() }}
        />
      </Container>
    );
  }
}

export default ErrorBoundary;
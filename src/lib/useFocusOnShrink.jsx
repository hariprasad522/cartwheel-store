import { useEffect, useRef } from "react";

// When a list gets shorter, move focus to the page heading.
export const useFocusOnShrink = (length) => {
  const previous = useRef(length);

  useEffect(() => {
    if (length < previous.current) {
      document.getElementById("page-heading")?.focus();
    }
    previous.current = length;
  }, [length]);
};
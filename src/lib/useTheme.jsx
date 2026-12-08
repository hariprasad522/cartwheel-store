import { useEffect, useState } from "react";

const KEY = "cartwheel-theme";

export const useTheme = () => {
  // Read what the script in index.html already decided.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem(KEY, dark ? "dark" : "light");
    } catch {
      // storage can be blocked (private mode): the theme still works for this visit
    }
  }, [dark]);

  return { dark, toggle: () => setDark((d) => !d) };
};
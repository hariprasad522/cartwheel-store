import { useEffect, useState } from "react";

export const useStoredState = (key, load) => {
  const [value, setValue] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage blocked (private mode): the app still works for this visit
    }
  }, [key, value]);

  return [value, setValue];
};
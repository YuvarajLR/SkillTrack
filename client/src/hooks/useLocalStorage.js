import { useState, useEffect } from "react";

// Works like useState, but saves the value in the browser.
// Later (Day 6) you will replace this with API calls to your backend.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage can fail in private mode, ignore
    }
  }, [key, value]);

  return [value, setValue];
}

import { useState } from "react";

// The controls still work in memory when the browser blocks storage.
export function usePreference<T extends string>(
  scope: "localStorage" | "sessionStorage",
  key: string,
  choices: readonly T[],
  fallback: T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window[scope].getItem(key);
      return choices.find((choice) => choice === saved) ?? fallback;
    } catch {
      return fallback;
    }
  });

  function choose(next: T) {
    setValue(next);
    try {
      window[scope].setItem(key, next);
    } catch {
      // Persistence is optional.
    }
  }

  return [value, choose] as const;
}

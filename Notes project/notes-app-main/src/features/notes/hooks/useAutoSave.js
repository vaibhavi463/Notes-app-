import { useEffect, useRef, useState } from "react";

export function useAutoSave({
  value,
  onSave,
  delay = 2000,
  enabled = true,
}) {
  const timeoutRef = useRef(null);
  const lastValueRef = useRef(value);
  const [status, setStatus] = useState("idle");
  // idle | saving | saved

  // Update lastValueRef when value changes while disabled or on initial mount
  useEffect(() => {
    if (!enabled) {
      lastValueRef.current = value;
    }
  }, [value, enabled]);

  useEffect(() => {
    if (!enabled) return;
    if (value === lastValueRef.current) return;

    // clear any pending save
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // schedule save AFTER user stops typing
    timeoutRef.current = setTimeout(async () => {
      setStatus("saving");
      
      // Ensure "saving" shows for at least 800ms for visibility
      const saveStartTime = Date.now();
      
      await onSave(value);
      lastValueRef.current = value;

      const elapsed = Date.now() - saveStartTime;
      const remainingTime = Math.max(0, 800 - elapsed);

      setTimeout(() => {
        setStatus("saved");

        // hide "saved" after 2s
        setTimeout(() => {
          setStatus("idle");
        }, 2000);
      }, remainingTime);
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, onSave, delay, enabled]);

  return { status };
}

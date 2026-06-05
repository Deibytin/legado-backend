"use client";

import { useCallback, useId, useState } from "react";
import { ToastMessage } from "@/components/ui/Toast";

export function useToasts() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const baseId = useId();
  let counter = 0;

  const push = useCallback(
    (type: ToastMessage["type"], message: string) => {
      const id = `${baseId}-${Date.now()}-${counter++}`;
      setToasts((prev) => [...prev, { id, type, message }]);
    },
    [baseId],
  );

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, push, dismiss };
}

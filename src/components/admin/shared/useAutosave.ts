"use client";

import { useEffect, useState } from "react";
import { clearDraft, loadDraft, saveDraft } from "@/lib/admin/storage";

export function useAutosave<T>(key: string, defaults: T) {
  const [data, setData] = useState<T>(defaults);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setData(loadDraft(key, defaults));
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hydrate once on mount
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    saveDraft(key, data);
  }, [key, data, hydrated]);

  function reset() {
    clearDraft(key);
    setData(defaults);
  }

  return { data, setData, hydrated, reset };
}

import { useEffect, useState } from "react";

type ListResult<T> = {
  items: T[];
  status: "loading" | "ready" | "error";
};

export const useList = <T>(url: string | null, userId?: string): ListResult<T> => {
  const [settled, setSettled] = useState<{
    url: string;
    userId: string | undefined;
    result: ListResult<T>;
  } | null>(null);

  useEffect(() => {
    if (url === null) return;

    const controller = new AbortController();

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Could not load list.");

        const items: T[] = await response.json();
        if (controller.signal.aborted) return;

        setSettled({ url, userId, result: { items, status: "ready" } });
      } catch {
        if (controller.signal.aborted) return;
        setSettled({ url, userId, result: { items: [], status: "error" } });
      }
    };

    load();
    return () => controller.abort();
  }, [url, userId]);

  if (settled?.url === url && settled.userId === userId) {
    return settled.result;
  }

  return {
    items: settled?.userId === userId ? (settled?.result.items ?? []) : [],
    status: "loading",
  };
};

import { useEffect, useRef, useState } from "react";

type ListResult<T> = {
  items: T[];
  status: "loading" | "ready" | "error";
};

type UseListResult<T> = ListResult<T> & {
  updateAndRefresh: (update: (items: T[]) => T[]) => void;
};

export const useList = <T>(url: string | null, userId?: string): UseListResult<T> => {
  const [revision, setRevision] = useState(0);
  const activeRequest = useRef<AbortController | null>(null);
  const [settled, setSettled] = useState<{
    url: string;
    userId: string | undefined;
    revision: number;
    result: ListResult<T>;
  } | null>(null);

  useEffect(() => {
    if (url === null) return;

    const controller = new AbortController();
    activeRequest.current = controller;

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Could not load list.");

        const items: T[] = await response.json();
        if (controller.signal.aborted) return;

        setSettled({
          url,
          userId,
          revision,
          result: { items, status: "ready" },
        });
      } catch {
        if (controller.signal.aborted) return;
        setSettled({
          url,
          userId,
          revision,
          result: { items: [], status: "error" },
        });
      }
    };

    load();
    return () => {
      controller.abort();
      activeRequest.current = null;
    };
  }, [url, userId, revision]);

  const updateAndRefresh = (update: (items: T[]) => T[]) => {
    activeRequest.current?.abort();

    setSettled((current) => {
      if (!current || current.userId !== userId) return current;

      return {
        ...current,
        result: { ...current.result, items: update(current.result.items) },
      };
    });

    setRevision((value) => value + 1);
  };

  if (settled?.url === url && settled.userId === userId && settled.revision === revision) {
    return { ...settled.result, updateAndRefresh };
  }

  return {
    items: settled && settled?.userId === userId ? settled.result.items : [],
    status: "loading",
    updateAndRefresh,
  };
};

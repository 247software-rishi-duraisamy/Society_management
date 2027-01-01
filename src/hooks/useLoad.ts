import { useCallback, useEffect, useState } from "react";

type LoadState<T> =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: T };

/**
 * Loads data when the component opens, and again when `load` changes.
 * `load` must keep the same identity between renders.
 */
export function useLoad<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<LoadState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Cancel the request if the user leaves the page before it completes.
    const controller = new AbortController();

    load(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setState({ status: "ready", data });
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setState({ status: "error" });
      },
    );

    return () => controller.abort();
  }, [load, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }

  /** Replaces the loaded data, for example after a change is saved. */
  const setData = useCallback((next: T | ((current: T) => T)) => {
    setState((current) => {
      if (current.status !== "ready") return current;
      const data = next instanceof Function ? next(current.data) : next;
      return { status: "ready", data };
    });
  }, []);

  return { state, retry, setData };
}

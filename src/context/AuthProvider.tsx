import { type ReactNode, useEffect, useMemo } from "react";
import { fetchCurrentUser } from "../api/auth.api";
import { SESSION_ENDED } from "../api/client";
import LoadError from "../components/issues/LoadError";
import { useLoad } from "../hooks/useLoad";
import { AuthContext } from "./auth.context";

/** Finds out who is logged in before it shows a page. */
export default function AuthProvider({ children }: { children: ReactNode }) {
  const { state, retry, setData } = useLoad(fetchCurrentUser);

  useEffect(() => {
    const handleSessionEnd = () => setData(null);
    window.addEventListener(SESSION_ENDED, handleSessionEnd);
    return () => window.removeEventListener(SESSION_ENDED, handleSessionEnd);
  }, [setData]);

  const user = state.status === "ready" ? state.data : null;
  const auth = useMemo(() => ({ user, setUser: setData }), [user, setData]);

  if (state.status === "loading") {
    return (
      <div role="status" className="p-10">
        Loading...
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="p-10">
        <LoadError message="We could not reach the server." onRetry={retry} />
      </div>
    );
  }

  return <AuthContext value={auth}>{children}</AuthContext>;
}

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/auth.context";
import type { Role } from "../../types/user";

/** Shows its pages only to logged-in users, and only to one role if given. */
export function RequireUser({ role }: { role?: Role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return <Outlet />;
}

/** Shows its pages only to visitors. A logged-in user goes to the home page. */
export function RequireVisitor() {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : <Outlet />;
}

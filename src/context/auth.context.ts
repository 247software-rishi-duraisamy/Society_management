import { createContext, useContext } from "react";
import type { User } from "../types/user";

interface Auth {
  user: User | null;
  /** Changes the logged-in user after a login, a sign-up or a logout. */
  setUser: (user: User | null) => void;
}

export const AuthContext = createContext<Auth | null>(null);

export function useAuth(): Auth {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth needs an AuthProvider");
  return auth;
}

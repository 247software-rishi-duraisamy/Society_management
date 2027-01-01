import type { LoginDetails, SignUpDetails, User } from "../types/user";
import { request } from "./client";

/** Returns the logged-in user, or null if nobody is logged in. */
export function fetchCurrentUser(signal: AbortSignal): Promise<User | null> {
  return request("/auth/me", { signal });
}

export function login(details: LoginDetails): Promise<User> {
  return request("/auth/login", { method: "POST", body: details });
}

/** Creates a resident account and logs in. */
export function signUp(details: SignUpDetails): Promise<User> {
  return request("/auth/signup", { method: "POST", body: details });
}

export function logout(): Promise<void> {
  return request("/auth/logout", { method: "POST" });
}

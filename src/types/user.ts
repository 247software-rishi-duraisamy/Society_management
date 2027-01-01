export type Role = "resident" | "admin";

/** The logged-in user. An admin has no block and flat. */
export interface User {
  name: string;
  email: string;
  role: Role;
  block: string | null;
  flat: string | null;
}

export interface LoginDetails {
  email: string;
  password: string;
}

export interface SignUpDetails extends LoginDetails {
  name: string;
  block: string;
  flat: string;
}

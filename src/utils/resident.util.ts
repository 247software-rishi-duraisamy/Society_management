import type { Issue } from "../types/issues";

/** Example: "Block A, Flat 302" */
export function formatHome(block: string | null, flat: string | null): string {
  return `Block ${block ?? "?"}, Flat ${flat ?? "?"}`;
}

/** Example: "Asha Rao (Block A, Flat 302)" */
export function formatResident(resident: Issue["resident"]): string {
  // Complaints from before the login have no resident.
  if (!resident) return "Unknown resident";
  return `${resident.name} (${formatHome(resident.block, resident.flat)})`;
}

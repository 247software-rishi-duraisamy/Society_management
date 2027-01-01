import type { NewComplaint } from "../types/complaint";
import type { Issue, IssueStatus } from "../types/issues";
import { ApiError, request } from "./client";

function issuePath(id: string): string {
  return `/complaints/${encodeURIComponent(id)}`;
}

/** Returns the complaints that the user can see. The newest is first. */
export function fetchIssues(signal: AbortSignal): Promise<Issue[]> {
  return request("/complaints", { signal });
}

/** Returns one complaint, or null if the user has no complaint with this ID. */
export async function fetchIssue(
  id: string,
  signal: AbortSignal,
): Promise<Issue | null> {
  try {
    return await request<Issue>(issuePath(id), { signal });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

/** Saves a new complaint and returns it with its ID. */
export function createIssue(complaint: NewComplaint): Promise<Issue> {
  return request("/complaints", { method: "POST", body: complaint });
}

/** Changes the status. Only an admin can do this. */
export function updateIssueStatus(
  id: string,
  status: IssueStatus,
): Promise<Issue> {
  return request(`${issuePath(id)}/status`, {
    method: "PATCH",
    body: { status },
  });
}

/** Returns the names of all categories. */
export function fetchCategories(signal: AbortSignal): Promise<string[]> {
  return request("/categories", { signal });
}

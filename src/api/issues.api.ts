import type { Issue } from "../types/issues";

const BASE_URL = "/api/complaints";

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`The request failed with status ${response.status}`);
  }
  return response.json();
}

/** Returns all complaints. The newest complaint is first. */
export async function fetchIssues(signal: AbortSignal): Promise<Issue[]> {
  return readJson(await fetch(BASE_URL, { signal }));
}

/** Returns one complaint, or null if the ID does not exist. */
export async function fetchIssue(
  id: string,
  signal: AbortSignal,
): Promise<Issue | null> {
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, {
    signal,
  });
  return response.status === 404 ? null : readJson(response);
}

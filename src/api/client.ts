/** The window sends this event when the API says that nobody is logged in. */
export const SESSION_ENDED = "session-ended";

export class ApiError extends Error {
  status: number;
  /** The problem of each field, if the API rejected the data. */
  fields: Record<string, string>;

  constructor(
    status: number,
    message: string,
    fields: Record<string, string> = {},
  ) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

/** Sends a request to the API and returns the JSON answer. */
export async function request<T>(
  path: string,
  options: { method?: string; body?: unknown; signal?: AbortSignal } = {},
): Promise<T> {
  const { method = "GET", body, signal } = options;
  const response = await fetch(`/api${path}`, {
    method,
    signal,
    ...(body !== undefined && {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  });

  if (!response.ok) {
    if (response.status === 401) window.dispatchEvent(new Event(SESSION_ENDED));
    // A proxy error has no JSON body.
    const error = await response.json().catch(() => null);
    throw new ApiError(
      response.status,
      error?.message ?? `The request failed with status ${response.status}`,
      error?.errors,
    );
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

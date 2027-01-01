export const ISSUE_STATUSES = ["Pending", "In Progress", "Resolved"] as const;
export type IssueStatus = (typeof ISSUE_STATUSES)[number];

/** A complaint as the API returns it. The dates are ISO 8601 text. */
export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  urgency: "Low" | "Medium" | "High";
  status: IssueStatus;
  createdAt: string;
  updatedAt: string;
  /** Who raised it, or null for a complaint from before the login. */
  resident: { name: string; block: string | null; flat: string | null } | null;
}

export type IssueStatus = "Pending" | "In Progress" | "Resolved";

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
}

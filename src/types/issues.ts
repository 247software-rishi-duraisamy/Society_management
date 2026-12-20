export type IssueStatus = "Pending" | "In Progress" | "Resolved";

export interface Issue {
  id: string;
  title: string;
  location: string;
  createdAt: string;
  status: IssueStatus;
  lastUpdated: string;
  description: string;
}
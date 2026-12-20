import type { Issue } from "../types/issues.ts";

export const mockIssues: Issue[] = [
  {
    id: "CMP-1024",
    title: "Water Leakage in Parking",
    location: "Block B, Basement Parking",
    createdAt: "18 Dec 2026",
    status: "In Progress",
    lastUpdated: "2 hours ago",
    description: "Water is leaking from the ceiling in the basement parking area.",
  },
  {
    id: "CMP-1021",
    title: "Lift Not Working",
    location: "Block A, 2nd Floor",
    createdAt: "15 Dec 2026",
    status: "Resolved",
    lastUpdated: "16 Dec 2026",
    description: "The lift was not responding to floor buttons.",
  },
  {
    id: "CMP-1018",
    title: "Streetlight Issue",
    location: "Community Entrance",
    createdAt: "12 Dec 2026",
    status: "Pending",
    lastUpdated: "3 days ago",
    description: "The streetlight near the community entrance is not working.",
  },
];
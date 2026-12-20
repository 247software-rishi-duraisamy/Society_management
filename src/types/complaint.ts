export interface Complaint {
  category: string;
  description: string;
  location: string;
  urgency: "Low" | "Medium" | "High";
  evidence?: File;
}
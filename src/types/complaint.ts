export interface Complaint {
  category: string;
  description: string;
  location: string;
  urgency: "Low" | "Medium" | "High";
  evidence?: File;
}

/** The details that the API needs to create a complaint. */
export interface NewComplaint extends Omit<Complaint, "evidence"> {
  title: string;
}

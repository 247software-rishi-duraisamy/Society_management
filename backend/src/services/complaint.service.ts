import { Complaint, type URGENCIES } from "../models/complaint.model.js";
import { Counter } from "../models/counter.model.js";
import { findOrAddCategory } from "./category.service.js";

const FIRST_COMPLAINT_NUMBER = 1001;

export interface NewComplaint {
  title: string;
  description: string;
  category: string;
  location: string;
  urgency: (typeof URGENCIES)[number];
}

async function nextComplaintId(): Promise<string> {
  const counter = await Counter.findByIdAndUpdate(
    "complaint",
    { $inc: { value: 1 } },
    { upsert: true, returnDocument: "after" },
  ).orFail();
  return `CMP-${FIRST_COMPLAINT_NUMBER + counter.value - 1}`;
}

export async function createComplaint(input: NewComplaint) {
  // Copy each field by name, so that a caller cannot set the ID or the status.
  const complaint = new Complaint({
    title: input.title,
    description: input.description,
    category: input.category,
    location: input.location,
    urgency: input.urgency,
  });

  // Validate first, so that a rejected complaint does not add a category.
  await complaint.validate({ pathsToSkip: ["complaintId"] });

  complaint.category = await findOrAddCategory(complaint.category);
  complaint.complaintId = await nextComplaintId();
  return complaint.save();
}

/** Returns all complaints. The newest complaint is first. */
export function listComplaints() {
  return Complaint.find().sort({ createdAt: -1 });
}

export function findComplaint(complaintId: string) {
  return Complaint.findOne({ complaintId });
}

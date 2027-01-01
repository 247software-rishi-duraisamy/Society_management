import { Complaint, type URGENCIES } from "../models/complaint.model.js";
import { Counter } from "../models/counter.model.js";
import type { UserDocument } from "../models/user.model.js";
import { findOrAddCategory } from "./category.service.js";

const FIRST_COMPLAINT_NUMBER = 1001;

export interface NewComplaint {
  title: string;
  description: string;
  category: string;
  location: string;
  urgency: (typeof URGENCIES)[number];
}

/** The details of the resident that a complaint shows. */
export interface WithResident {
  resident: Pick<UserDocument, "name" | "block" | "flat"> | null;
}

const RESIDENT = { path: "resident", select: "name block flat" };

async function nextComplaintId(): Promise<string> {
  const counter = await Counter.findByIdAndUpdate(
    "complaint",
    { $inc: { value: 1 } },
    { upsert: true, returnDocument: "after" },
  ).orFail();
  return `CMP-${FIRST_COMPLAINT_NUMBER + counter.value - 1}`;
}

export async function createComplaint(
  input: NewComplaint,
  resident: UserDocument,
) {
  // Copy each field by name, so that a caller cannot set the ID or the status.
  const complaint = new Complaint({
    resident: resident._id,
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
  await complaint.save();
  return complaint.populate<WithResident>(RESIDENT);
}

/** An admin can see all complaints, and a resident only their own. */
function visibleTo(user: UserDocument) {
  return user.role === "admin" ? {} : { resident: user._id };
}

/** Returns the complaints that the user can see. The newest is first. */
export function listComplaints(user: UserDocument) {
  return Complaint.find(visibleTo(user))
    .sort({ createdAt: -1 })
    .populate<WithResident>(RESIDENT);
}

/** Returns null if the complaint does not exist or the user cannot see it. */
export function findComplaint(complaintId: string, user: UserDocument) {
  return Complaint.findOne({ ...visibleTo(user), complaintId })
    .populate<WithResident>(RESIDENT);
}

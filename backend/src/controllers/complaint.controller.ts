import type { Request, Response } from "express";
import { getCurrentUser } from "../middleware/auth.middleware.js";
import type { ComplaintDocument } from "../models/complaint.model.js";
import {
  createComplaint,
  findComplaint,
  listComplaints,
  type WithResident,
} from "../services/complaint.service.js";

type IdParams = { id: string };

function toResponse(
  complaint: Omit<ComplaintDocument, "resident"> & WithResident,
) {
  const { resident } = complaint;
  return {
    id: complaint.complaintId,
    title: complaint.title,
    description: complaint.description,
    category: complaint.category,
    location: complaint.location,
    urgency: complaint.urgency,
    status: complaint.status,
    createdAt: complaint.createdAt,
    updatedAt: complaint.updatedAt,
    resident: resident
      ? {
          name: resident.name,
          block: resident.block ?? null,
          flat: resident.flat ?? null,
        }
      : null,
  };
}

export async function create(req: Request, res: Response) {
  const complaint = await createComplaint(
    req.body ?? {},
    getCurrentUser(res),
  );
  res.status(201).json(toResponse(complaint));
}

export async function list(_req: Request, res: Response) {
  const complaints = await listComplaints(getCurrentUser(res));
  res.json(complaints.map(toResponse));
}

export async function getOne(req: Request<IdParams>, res: Response) {
  const complaint = await findComplaint(
    req.params.id,
    getCurrentUser(res),
  );
  if (!complaint) {
    res.status(404).json({ message: "Complaint not found" });
    return;
  }
  res.json(toResponse(complaint));
}

export async function updateStatus(req: Request<IdParams>, res: Response) {
  const complaint = await findComplaint(
    req.params.id,
    getCurrentUser(res),
  );
  if (!complaint) {
    res.status(404).json({ message: "Complaint not found" });
    return;
  }
  // The model rejects a missing or unknown status.
  complaint.set("status", req.body?.status ?? null);
  await complaint.save();
  res.json(toResponse(complaint));
}

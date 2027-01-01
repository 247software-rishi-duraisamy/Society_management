import { type HydratedDocument, type InferSchemaType, model, Schema } from "mongoose";

export const URGENCIES = ["Low", "Medium", "High"] as const;
export const STATUSES = ["Pending", "In Progress", "Resolved"] as const;

const complaintSchema = new Schema(
  {
    complaintId: { type: String, required: true, unique: true },
    // The resident who raised it. Complaints from before the login have none.
    resident: { type: Schema.Types.ObjectId, ref: "User", immutable: true },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [120, "Title must be 120 characters or fewer"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [2000, "Description must be 2000 characters or fewer"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      maxlength: [40, "Category must be 40 characters or fewer"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [200, "Location must be 200 characters or fewer"],
    },
    urgency: {
      type: String,
      required: [true, "Urgency is required"],
      enum: { values: URGENCIES, message: "Urgency must be Low, Medium or High" },
    },
    status: {
      type: String,
      required: [true, "Status is required"],
      enum: {
        values: STATUSES,
        message: "Status must be Pending, In Progress or Resolved",
      },
      default: "Pending",
    },
  },
  { timestamps: true },
);

// My Issues lists the complaints of one resident, newest first.
complaintSchema.index({ resident: 1, createdAt: -1 });

export type ComplaintDocument = HydratedDocument<
  InferSchemaType<typeof complaintSchema>
>;

export const Complaint = model("Complaint", complaintSchema);

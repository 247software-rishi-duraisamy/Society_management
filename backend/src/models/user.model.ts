import { type HydratedDocument, type InferSchemaType, model, Schema } from "mongoose";

export const ROLES = ["resident", "admin"] as const;
export type Role = (typeof ROLES)[number];

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    // Always lowercase, so that one address cannot have two accounts.
    email: { type: String, required: true, unique: true, lowercase: true },
    // Queries leave this out unless they ask for it.
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, required: true, enum: ROLES },
    // An admin has no block and flat.
    block: { type: String },
    flat: { type: String },
  },
  { timestamps: true },
);

export type UserDocument = HydratedDocument<InferSchemaType<typeof userSchema>>;

export const User = model("User", userSchema);

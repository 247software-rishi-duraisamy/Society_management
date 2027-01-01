import { model, Schema } from "mongoose";

const sessionSchema = new Schema({
  // Only a hash is stored, so a copy of the database does not let anyone log in.
  tokenHash: { type: String, required: true, unique: true },
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  // MongoDB deletes the session after this time.
  expiresAt: { type: Date, required: true, expires: 0 },
});

export const Session = model("Session", sessionSchema);

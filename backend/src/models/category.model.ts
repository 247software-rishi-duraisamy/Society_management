import { model, Schema } from "mongoose";

const categorySchema = new Schema({
  // The name that residents see.
  name: { type: String, required: true },
  // The lowercase name. It prevents duplicates such as "Lift" and "lift".
  key: { type: String, required: true, unique: true },
});

export const Category = model("Category", categorySchema);
